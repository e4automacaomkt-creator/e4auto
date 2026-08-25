-- Create a table for career submissions
CREATE TABLE public.careers_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  telefone TEXT,
  funcao TEXT NOT NULL,
  linkedin TEXT,
  resume_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.careers_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can submit a career application" 
ON public.careers_submissions 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Only authenticated users can view submissions" 
ON public.careers_submissions 
FOR SELECT 
USING (auth.role() = 'authenticated');

-- Create storage bucket for resumes
INSERT INTO storage.buckets (id, name, public) VALUES ('resumes', 'resumes', true);

-- Create policies for resume uploads
CREATE POLICY "Public Resume Uploads"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'resumes');

CREATE POLICY "Public Resume Access"
ON storage.objects
FOR SELECT
USING (bucket_id = 'resumes');