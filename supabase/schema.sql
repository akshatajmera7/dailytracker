-- Personal Body Tracker - Supabase Schema
-- Run this in your Supabase SQL Editor to set up the database

CREATE TABLE profiles (
  id uuid primary key references auth.users(id),
  name text,
  created_at timestamp default now()
);

CREATE TABLE exercises (
  id uuid primary key default gen_random_uuid(),
  name text,
  sets int,
  reps text,
  seconds int
);

CREATE TABLE workouts (
  id uuid primary key default gen_random_uuid(),
  day_number int,
  title text
);

CREATE TABLE workout_exercises (
  id uuid primary key default gen_random_uuid(),
  workout_id uuid references workouts(id),
  exercise_id uuid references exercises(id),
  position int
);

CREATE TABLE sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  workout_day int,
  tennis boolean,
  completed boolean,
  created_at timestamp default now()
);

CREATE TABLE habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  habit_name text
);

CREATE TABLE habit_logs (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid references habits(id),
  log_date date,
  value boolean
);

CREATE TABLE grooming_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  type text,
  date date
);

CREATE TABLE body_metrics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  weight numeric,
  waist numeric,
  chest numeric,
  thigh numeric,
  date date
);

CREATE TABLE skincare_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  routine_type text, -- 'morning' or 'night'
  step_id text,
  log_date date,
  completed boolean default false
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE habit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE grooming_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE body_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE skincare_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies (users can only access their own data)
CREATE POLICY "Users can view own profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own sessions" ON sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own habits" ON habits FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own habit_logs" ON habit_logs FOR ALL USING (
  habit_id IN (SELECT id FROM habits WHERE user_id = auth.uid())
);
CREATE POLICY "Users can manage own grooming_logs" ON grooming_logs FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own body_metrics" ON body_metrics FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own skincare_logs" ON skincare_logs FOR ALL USING (auth.uid() = user_id);
