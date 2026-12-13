CREATE TABLE public.public_flashcard_sets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  share_token text NOT NULL UNIQUE,
  cards jsonb NOT NULL,
  student_name text,
  student_email text,
  teacher_email text,
  teacher_name text,
  send_count integer NOT NULL DEFAULT 0,
  sent_at timestamptz,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.public_flashcard_sets TO service_role;
ALTER TABLE public.public_flashcard_sets ENABLE ROW LEVEL SECURITY;
CREATE INDEX public_flashcard_sets_expires_at_idx ON public.public_flashcard_sets (expires_at);