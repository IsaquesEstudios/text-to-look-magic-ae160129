ALTER TABLE public.shares ADD COLUMN IF NOT EXISTS phase_fee numeric(12,2) NOT NULL DEFAULT 0;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS actual_purchase_value numeric(12,2);
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS sale_discovery_fee numeric(12,2) NOT NULL DEFAULT 0;

DROP FUNCTION IF EXISTS public.admin_link_investor_phase(uuid, uuid, numeric, text);

CREATE OR REPLACE FUNCTION public.admin_link_investor_phase(p_property_id uuid, p_user_id uuid, p_amount numeric, p_phase text, p_fee numeric)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $function$
DECLARE v_credits numeric; v_title text;
BEGIN
  IF NOT has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Apenas administradores'; END IF;
  IF p_phase NOT IN ('purchase','renovation') THEN RAISE EXCEPTION 'Etapa inválida'; END IF;
  IF p_amount IS NULL OR p_amount <= 0 THEN RAISE EXCEPTION 'Valor inválido'; END IF;
  IF p_fee IS NULL OR p_fee < 0 OR p_fee >= p_amount THEN RAISE EXCEPTION 'Taxa inválida: deve ser menor que o aporte'; END IF;
  SELECT title INTO v_title FROM properties WHERE id = p_property_id;
  IF v_title IS NULL THEN RAISE EXCEPTION 'Propriedade não encontrada'; END IF;
  SELECT credits INTO v_credits FROM profiles WHERE user_id = p_user_id;
  IF v_credits IS NULL THEN RAISE EXCEPTION 'Usuário não encontrado'; END IF;
  IF v_credits < p_amount THEN RAISE EXCEPTION 'Créditos insuficientes. Saldo: $%', round(v_credits,2); END IF;
  INSERT INTO shares (property_id, user_id, quantity, amount_paid, phase, phase_fee) VALUES (p_property_id, p_user_id, 1, p_amount, p_phase, round(p_fee,2));
  UPDATE profiles SET credits = credits - p_amount WHERE user_id = p_user_id;
  INSERT INTO credit_transactions (user_id, amount, type, description, created_by)
  VALUES (p_user_id, -p_amount, 'deposit', CASE WHEN p_phase='purchase' THEN 'Compra - ' ELSE 'Reforma - ' END || v_title, auth.uid());
END; $function$;

CREATE OR REPLACE FUNCTION public.admin_update_share_phase(p_share_id uuid, p_new_amount numeric, p_fee numeric)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $function$
DECLARE v_s RECORD; v_diff numeric; v_credits numeric;
BEGIN
  IF NOT has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Apenas administradores'; END IF;
  IF p_new_amount IS NULL OR p_new_amount <= 0 THEN RAISE EXCEPTION 'Valor inválido'; END IF;
  IF p_fee IS NULL OR p_fee < 0 OR p_fee >= p_new_amount THEN RAISE EXCEPTION 'Taxa inválida: deve ser menor que o aporte'; END IF;
  SELECT s.*, p.title INTO v_s FROM shares s JOIN properties p ON p.id = s.property_id WHERE s.id = p_share_id;
  IF v_s.id IS NULL THEN RAISE EXCEPTION 'Vínculo não encontrado'; END IF;
  v_diff := p_new_amount - v_s.amount_paid;
  IF v_diff > 0 THEN
    SELECT credits INTO v_credits FROM profiles WHERE user_id = v_s.user_id;
    IF v_credits < v_diff THEN RAISE EXCEPTION 'Créditos insuficientes. Saldo: $%', round(v_credits,2); END IF;
  END IF;
  UPDATE shares SET amount_paid = p_new_amount, phase_fee = round(p_fee,2) WHERE id = p_share_id;
  IF v_diff <> 0 THEN
    UPDATE profiles SET credits = credits - v_diff WHERE user_id = v_s.user_id;
    INSERT INTO credit_transactions (user_id, amount, type, description, created_by)
    VALUES (v_s.user_id, -v_diff, CASE WHEN v_diff > 0 THEN 'deposit' ELSE 'refund' END, 'Ajuste de valor - ' || v_s.title, auth.uid());
  END IF;
END; $function$;

REVOKE EXECUTE ON FUNCTION public.admin_link_investor_phase(uuid, uuid, numeric, text, numeric) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.admin_update_share_phase(uuid, numeric, numeric) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_link_investor_phase(uuid, uuid, numeric, text, numeric) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_update_share_phase(uuid, numeric, numeric) TO authenticated;