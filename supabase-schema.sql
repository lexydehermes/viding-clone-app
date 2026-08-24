-- Viding Clone Database Schema
-- Run this in Supabase SQL Editor

-- Users table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Templates table
CREATE TABLE IF NOT EXISTS public.templates (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  image_url TEXT,
  preview_url TEXT,
  price DECIMAL(10,2) DEFAULT 0,
  is_premium BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Invitations table
CREATE TABLE IF NOT EXISTS public.invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  template_id INTEGER REFERENCES public.templates(id),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  groom_name TEXT,
  bride_name,
  wedding_date DATE,
  venue_name,
  venue_address,
  is_published BOOLEAN DEFAULT false,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Guests table
CREATE TABLE IF NOT EXISTS public.guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID REFERENCES public.invitations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  is_attending BOOLEAN,
  total_guests INTEGER DEFAULT 1,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample templates
INSERT INTO public.templates (name, description, category, image_url, price) VALUES
('Tema 29', 'Glamve', 'Classic', 'https://cdn.viding.co/assets/landing/v3-assets/01KA1BP8CQP4G59WKEN6B9QTJ.webp', 0),
('Tema 28', 'Elegant Gold', 'Classic', 'https://cdn.viding.co/assets/landing/v3-assets/01KA1C04S3XQMTHEG9TVDR4VH9.webp', 0),
('Tema 26', 'Royal Blue', 'Modern', 'https://cdn.viding.co/assets/landing/v3-assets/01KA1FJJFh0E4GA3853G3205X0.webp', 0);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Templates policies (public read)
CREATE POLICY "Anyone can view templates" ON public.templates FOR SELECT USING (true);

-- Invitations policies
CREATE POLICY "Users can view own invitations" ON public.invitations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create invitations" ON public.invitations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own invitations" ON public.invitations FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own invitations" ON public.invitations FOR DELETE USING (auth.uid() = user_id);

-- Guests policies (public can insert for RSVP)
CREATE POLICY "Invitation owners can view guests" ON public.guests FOR SELECT USING (
  invitation_id IN (SELECT id FROM public.invitations WHERE user_id = auth.uid())
);
CREATE POLICY "Anyone can RSVP" ON public.guests FOR INSERT WITH CHECK (true);
