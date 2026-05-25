-- Seed quotes
insert into public.quotes (text, author, category) values
  ('You don''t have to be positive all the time. It''s perfectly okay to feel sad, angry, annoyed, frustrated, scared, or anxious. Having feelings doesn''t make you a negative person. It makes you human.', 'Lori Deschene', 'self-compassion'),
  ('Be gentle with yourself. You are a child of the universe, no less than the trees and the stars.', 'Max Ehrmann', 'self-compassion'),
  ('You are allowed to be both a masterpiece and a work in progress simultaneously.', 'Sophia Bush', 'growth'),
  ('There is hope, even when your brain tells you there isn''t.', 'John Green', 'hope'),
  ('Recovery is not one and done. It is a lifelong journey that takes place one day, one step at a time.', 'Unknown', 'recovery'),
  ('Healing is not linear.', 'Unknown', 'recovery'),
  ('Your feelings are valid.', 'Unknown', 'self-compassion'),
  ('It''s okay to not be okay.', 'Unknown', 'hope'),
  ('Progress, not perfection.', 'Unknown', 'growth'),
  ('You survived every difficult day so far. That''s a 100% success rate.', 'Unknown', 'resilience');

-- Seed stories
insert into public.stories (title, body, author_name, category) values
  (
    'Finding Light After Loss',
    'Two years ago I lost my mother unexpectedly. Grief is strange — it doesn''t follow a schedule. Some mornings I''d wake up fine and by noon I''d be in tears in a bathroom stall at work. What helped me most wasn''t pretending to be okay. It was letting myself not be. I started writing three things each morning — not gratitude lists, just observations. A red mug. The way light hit the window. Slowly, I started noticing beauty again. Grief doesn''t go away, but it makes room.',
    'Jamie',
    'grief'
  ),
  (
    'Anxiety Isn''t a Life Sentence',
    'I had my first panic attack at 22. I thought I was dying. The ER told me I was healthy and handed me a pamphlet. I spent years believing something was fundamentally broken in me. Therapy helped me understand that anxiety is my nervous system being overly protective, not a character flaw. Learning to work with it instead of against it changed everything. I still have hard days. But now I have tools, and more importantly — I have compassion for myself.',
    'Marcus',
    'anxiety'
  ),
  (
    'Small Steps, Real Change',
    'My therapist once told me that healing happens in the mundane. I didn''t believe her. I wanted a breakthrough, a big moment. But it happened in the small things — making my bed, texting a friend back, eating a real meal. Each tiny act was a vote for the person I wanted to become. A year later I look back and I can''t pinpoint a single turning point. It was the accumulation of a thousand small choices to keep going.',
    'Priya',
    'recovery'
  );

-- Seed videos
insert into public.videos (title, description, url, thumbnail_url, category) values
  (
    'You Are Not Alone — A Letter to Anyone Struggling',
    'A warm, honest letter read aloud for anyone going through a hard time.',
    'https://www.youtube.com/watch?v=example1',
    null,
    'hope'
  ),
  (
    '5-Minute Grounding Exercise for Anxiety',
    'A simple, effective grounding technique you can do anywhere.',
    'https://www.youtube.com/watch?v=example2',
    null,
    'anxiety'
  ),
  (
    'The Science of Self-Compassion',
    'Dr. Kristin Neff explains why being kind to yourself isn''t weakness.',
    'https://www.youtube.com/watch?v=example3',
    null,
    'self-compassion'
  );
