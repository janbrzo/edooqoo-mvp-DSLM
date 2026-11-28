CREATE OR REPLACE FUNCTION public.start_test_by_share_token(p_share_token text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_updated integer;
BEGIN
  UPDATE public.student_tests
  SET status = 'in_progress', started_at = COALESCE(started_at, now())
  WHERE p_share_token IS NOT NULL
    AND length(p_share_token) >= 8
    AND share_token = p_share_token
    AND deleted_at IS NULL
    AND status = 'assigned'
    AND (share_token_expires_at IS NULL OR share_token_expires_at > now());
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated > 0;
END;
$function$;

CREATE OR REPLACE FUNCTION public.set_test_answered_count_by_share_token(p_share_token text, p_answered_count integer)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_updated integer;
BEGIN
  UPDATE public.student_tests
  SET answered_count = p_answered_count
  WHERE p_share_token IS NOT NULL
    AND length(p_share_token) >= 8
    AND share_token = p_share_token
    AND deleted_at IS NULL
    AND (share_token_expires_at IS NULL OR share_token_expires_at > now());
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated > 0;
END;
$function$;