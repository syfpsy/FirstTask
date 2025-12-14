-- Seed Data for Teacher Community Forum

-- Categories
INSERT INTO categories (id, name, description, slug, sort_order) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Classroom Practice', 'Teaching strategies, lesson planning, and classroom management', 'classroom-practice', 1),
  ('22222222-2222-2222-2222-222222222222', 'Technology & Innovation', 'EdTech, digital tools, and innovation in education', 'technology-innovation', 2),
  ('33333333-3333-3333-3333-333333333333', 'Professional Development', 'Career growth, certifications, and teacher wellness', 'professional-development', 3);

-- Boards
INSERT INTO boards (id, category_id, name, description, slug, thread_count, sort_order) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Lesson Planning', 'Share lesson plans, unit ideas, and curriculum resources', 'lesson-planning', 5, 1),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'Classroom Management', 'Strategies for behavior management and creating positive learning environments', 'classroom-management', 8, 2),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '11111111-1111-1111-1111-111111111111', 'Assessment & Grading', 'Discuss assessment strategies, rubrics, and grading practices', 'assessment-grading', 4, 3),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', '22222222-2222-2222-2222-222222222222', 'AI in Education', 'Exploring artificial intelligence tools for teaching and learning', 'ai-in-education', 12, 1),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '22222222-2222-2222-2222-222222222222', 'Digital Tools & Apps', 'Reviews and recommendations for educational technology', 'digital-tools-apps', 6, 2),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', '33333333-3333-3333-3333-333333333333', 'Teacher Wellness', 'Self-care, work-life balance, and mental health for educators', 'teacher-wellness', 7, 1),
  ('10000000-0000-0000-0000-000000000001', '33333333-3333-3333-3333-333333333333', 'Career Advice', 'Job searching, interviews, and professional growth', 'career-advice', 3, 2);

-- Tags
INSERT INTO tags (id, name, slug) VALUES
  ('tag00001-0000-0000-0000-000000000001', 'Elementary', 'elementary'),
  ('tag00002-0000-0000-0000-000000000002', 'Middle School', 'middle-school'),
  ('tag00003-0000-0000-0000-000000000003', 'High School', 'high-school'),
  ('tag00004-0000-0000-0000-000000000004', 'Math', 'math'),
  ('tag00005-0000-0000-0000-000000000005', 'Science', 'science'),
  ('tag00006-0000-0000-0000-000000000006', 'English/ELA', 'english-ela'),
  ('tag00007-0000-0000-0000-000000000007', 'Special Education', 'special-education'),
  ('tag00008-0000-0000-0000-000000000008', 'STEM', 'stem'),
  ('tag00009-0000-0000-0000-000000000009', 'Remote Learning', 'remote-learning'),
  ('tag00010-0000-0000-0000-000000000010', 'Project-Based Learning', 'project-based-learning');

-- Sample admin profile (you'll need to create this user in Supabase Auth first)
-- This is a placeholder - in production, create via Supabase Auth UI
INSERT INTO profiles (id, email, display_name, grade_band, subjects, is_verified_teacher, role, bio) VALUES
  ('00000000-0000-0000-0000-000000000001', 'admin@teacherforum.com', 'Forum Admin', 'Other', ARRAY['All Subjects'], true, 'admin', 'Community moderator and forum administrator');

-- Sample threads (using admin as author)
INSERT INTO threads (id, board_id, author_id, title, content, slug, reply_count, view_count, last_activity_at) VALUES
  ('thread01-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '00000000-0000-0000-0000-000000000001',
   'Best practices for differentiated instruction?',
   'I''m looking for strategies to better differentiate instruction in my mixed-ability classroom. What techniques have worked well for you? Any resources you''d recommend?',
   'best-practices-differentiated-instruction', 12, 245, NOW() - INTERVAL '2 hours'),

  ('thread02-0000-0000-0000-000000000002', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '00000000-0000-0000-0000-000000000001',
   'Attention signals that actually work',
   'I''ve tried various attention signals with my 3rd graders, but they''re not as effective as I''d like. What attention-getting strategies do you use that students respond to consistently?',
   'attention-signals-that-work', 8, 189, NOW() - INTERVAL '5 hours'),

  ('thread03-0000-0000-0000-000000000003', 'dddddddd-dddd-dddd-dddd-dddddddddddd', '00000000-0000-0000-0000-000000000001',
   'ChatGPT for lesson planning - your experiences?',
   'I''ve been experimenting with ChatGPT to help generate lesson plan ideas and differentiation strategies. Has anyone else tried this? What prompts have you found most effective?',
   'chatgpt-lesson-planning-experiences', 24, 512, NOW() - INTERVAL '1 hour'),

  ('thread04-0000-0000-0000-000000000004', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '00000000-0000-0000-0000-000000000001',
   'Kahoot alternatives for formative assessment',
   'Love Kahoot but looking for other engaging digital tools for quick formative assessments. What tools do you use and why?',
   'kahoot-alternatives-formative-assessment', 15, 320, NOW() - INTERVAL '3 hours'),

  ('thread05-0000-0000-0000-000000000005', 'ffffffff-ffff-ffff-ffff-ffffffffffff', '00000000-0000-0000-0000-000000000001',
   'Managing teacher burnout mid-year',
   'Feeling exhausted and we''re only halfway through the school year. How do you maintain energy and enthusiasm when you''re running on empty?',
   'managing-teacher-burnout-mid-year', 19, 387, NOW() - INTERVAL '30 minutes'),

  ('thread06-0000-0000-0000-000000000006', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '00000000-0000-0000-0000-000000000001',
   'Favorite read-aloud books for 5th grade',
   'Building my read-aloud list for next semester. What chapter books have really engaged your 5th graders? Looking for diverse voices and compelling stories.',
   'favorite-read-aloud-books-5th-grade', 11, 156, NOW() - INTERVAL '6 hours'),

  ('thread07-0000-0000-0000-000000000007', 'cccccccc-cccc-cccc-cccc-cccccccccccc', '00000000-0000-0000-0000-000000000001',
   'Rubric design tips for project-based learning',
   'Developing rubrics for a major PBL unit. How do you balance specificity with flexibility? And how do you involve students in the rubric creation process?',
   'rubric-design-tips-pbl', 7, 134, NOW() - INTERVAL '8 hours'),

  ('thread08-0000-0000-0000-000000000008', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '00000000-0000-0000-0000-000000000001',
   'Restorative practices vs traditional discipline',
   'My school is shifting to restorative practices. For those who''ve made this transition, what challenges did you face and how did you overcome them?',
   'restorative-practices-vs-traditional', 13, 278, NOW() - INTERVAL '4 hours'),

  ('thread09-0000-0000-0000-000000000009', 'dddddddd-dddd-dddd-dddd-dddddddddddd', '00000000-0000-0000-0000-000000000001',
   'AI detection tools - are they reliable?',
   'With students potentially using AI for assignments, I''m wondering about detection tools like GPTZero. Has anyone used these? How accurate are they?',
   'ai-detection-tools-reliable', 16, 423, NOW() - INTERVAL '2 hours'),

  ('thread10-0000-0000-0000-000000000010', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001',
   'Switching from elementary to middle school - advice?',
   'After 8 years teaching 2nd grade, I''m considering a move to middle school. What should I know? How different is it really?',
   'switching-elementary-to-middle-school', 9, 201, NOW() - INTERVAL '7 hours'),

  ('thread11-0000-0000-0000-000000000011', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '00000000-0000-0000-0000-000000000001',
   'Google Classroom tips and tricks 2024',
   'What are your favorite Google Classroom features or workflows that make your life easier? Share your pro tips!',
   'google-classroom-tips-tricks-2024', 14, 298, NOW() - INTERVAL '5 hours'),

  ('thread12-0000-0000-0000-000000000012', 'ffffffff-ffff-ffff-ffff-ffffffffffff', '00000000-0000-0000-0000-000000000001',
   'Setting boundaries with parents and admin',
   'Struggling with after-hours emails and texts from parents. How do you set and maintain healthy professional boundaries?',
   'setting-boundaries-parents-admin', 22, 445, NOW() - INTERVAL '1 hour'),

  ('thread13-0000-0000-0000-000000000013', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '00000000-0000-0000-0000-000000000001',
   'Integrating SEL into academic lessons',
   'Looking for ways to naturally weave social-emotional learning into daily academic instruction rather than treating it as separate. Ideas?',
   'integrating-sel-academic-lessons', 10, 213, NOW() - INTERVAL '9 hours'),

  ('thread14-0000-0000-0000-000000000014', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '00000000-0000-0000-0000-000000000001',
   'Flexible seating success stories (and failures)',
   'Considering flexible seating for next year. What worked? What didn''t? Was it worth the investment and setup?',
   'flexible-seating-success-stories', 17, 356, NOW() - INTERVAL '3 hours'),

  ('thread15-0000-0000-0000-000000000015', 'dddddddd-dddd-dddd-dddd-dddddddddddd', '00000000-0000-0000-0000-000000000001',
   'Teaching students about AI literacy',
   'Since students are growing up with AI, how should we teach them to use it responsibly and understand its limitations?',
   'teaching-students-ai-literacy', 20, 489, NOW() - INTERVAL '45 minutes');

-- Sample posts/replies
INSERT INTO posts (thread_id, author_id, content) VALUES
  ('thread01-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Tiered assignments have been my go-to strategy. I create three versions of most activities - approaching, at, and above grade level.'),
  ('thread01-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Check out Carol Ann Tomlinson''s work on differentiation - her books are excellent resources!'),
  ('thread03-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'I use it mainly for generating discussion questions and differentiation ideas. The key is being very specific in your prompts.'),
  ('thread05-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'Self-care isn''t selfish! I started saying no to extra committees and using my prep period for actual prep. Game changer.');

-- News items
INSERT INTO news_items (id, author_id, title, content, slug, excerpt, topic, view_count, is_featured) VALUES
  ('news0001-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001',
   'New AI Guidelines Released for K-12 Educators',
   'The Department of Education has released comprehensive guidelines for using AI tools in K-12 classrooms. The guidelines emphasize transparency, student privacy, and the importance of maintaining human oversight in educational decisions. Key recommendations include: clearly communicating to students when AI is being used, ensuring AI tools meet accessibility standards, and using AI to enhance rather than replace teacher-student interactions. The full 50-page document is available for download and includes specific use cases and implementation strategies.',
   'new-ai-guidelines-k12-educators',
   'Department of Education releases comprehensive AI usage framework for schools',
   'AI in Education', 1234, true),

  ('news0002-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
   'Study Shows Project-Based Learning Improves Engagement',
   'A new five-year study from Stanford''s Graduate School of Education demonstrates that project-based learning significantly improves student engagement and long-term retention. The research followed 2,000 students across 50 schools and found that students in PBL classrooms showed 23% higher engagement scores and performed better on assessments measuring critical thinking and problem-solving. The study also found that PBL approaches were particularly effective for students from underrepresented backgrounds.',
   'study-shows-pbl-improves-engagement',
   'Stanford research highlights benefits of hands-on learning approaches',
   'Classroom Management', 892, true),

  ('news0003-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001',
   'Teacher Retention Crisis: New Data Shows Worsening Trends',
   'Latest data from the National Center for Education Statistics reveals that teacher retention continues to decline, with 44% of teachers leaving the profession within their first five years. The report identifies workload, inadequate compensation, and lack of administrative support as primary factors. Several states are responding with new initiatives including loan forgiveness programs, mentorship support for new teachers, and increased planning time.',
   'teacher-retention-crisis-new-data',
   'NCES report shows 44% of teachers leave within five years',
   'Professional Development', 1567, false),

  ('news0004-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001',
   'Digital Literacy Standards Updated for 2024',
   'ISTE (International Society for Technology in Education) has released updated digital literacy standards reflecting the current technological landscape. New additions include critical evaluation of AI-generated content, understanding of data privacy, and responsible social media citizenship. The updated standards provide grade-level benchmarks and suggested activities for implementation.',
   'digital-literacy-standards-updated-2024',
   'ISTE releases updated technology standards for students',
   'Technology Integration', 723, true),

  ('news0005-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001',
   'Mindfulness Programs Show Promise for Teacher Wellness',
   'A pilot program implementing daily mindfulness practices for educators has shown promising results in reducing stress and preventing burnout. The program, tested in 30 schools across three districts, included 10-minute guided meditation sessions, breathing exercises, and community support groups. Participating teachers reported 35% lower stress levels and 40% fewer stress-related sick days.',
   'mindfulness-programs-teacher-wellness',
   'Research supports meditation and breathing exercises for educators',
   'Teacher Wellness', 645, false),

  ('news0006-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000001',
   'Phonics Debate Reignited: What the Research Really Shows',
   'A comprehensive meta-analysis of reading instruction methods has reignited discussions about the science of reading. The research, examining 300 studies over 20 years, provides evidence for structured literacy approaches while acknowledging the complexity of reading development. Education experts are calling for nuanced implementation rather than one-size-fits-all mandates.',
   'phonics-debate-reignited-research',
   'New meta-analysis examines reading instruction effectiveness',
   'Curriculum & Instruction', 1823, true),

  ('news0007-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000001',
   'Climate Education Mandates Expand to 15 States',
   'Fifteen states now require climate change education as part of their science standards, up from just five states two years ago. The mandates typically include climate science, environmental impacts, and solutions-focused content. Teachers are receiving professional development and new curriculum resources to support implementation.',
   'climate-education-mandates-expand',
   'Growing number of states add climate change to required curriculum',
   'Policy & Legislation', 934, false),

  ('news0008-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000001',
   'Virtual Reality in Classrooms: Beyond the Hype',
   'As VR technology becomes more affordable, schools are exploring practical applications beyond the initial excitement. Successful implementations focus on experiences impossible in traditional classrooms: virtual field trips, historical recreations, and 3D molecular modeling. However, experts caution against technology for technology''s sake, emphasizing clear learning objectives.',
   'virtual-reality-classrooms-beyond-hype',
   'Schools find practical applications for VR technology',
   'Technology Integration', 567, false);

-- Articles
INSERT INTO articles (id, author_id, title, content, slug, excerpt, view_count, is_featured) VALUES
  ('article1-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001',
   'Building a Classroom Community: A First-Year Teacher''s Guide',
   'When I started my teaching career, I thought classroom management was about rules and consequences. I quickly learned it''s actually about relationships and community. Here''s what I wish I''d known from day one:\n\n**Start with Connection Before Content**\nThe first weeks of school set the tone for the entire year. Instead of jumping straight into curriculum, invest time in team-building activities and getting to know your students as individuals. I now spend the first week doing icebreakers, establishing classroom norms together (not imposing them), and creating spaces for students to share their interests and strengths.\n\n**Morning Meetings Transform the Day**\nImplementing daily morning meetings was a game-changer. We gather in a circle, do a greeting, share briefly, play a quick game, and preview the day. This 15-minute investment creates connection, builds social skills, and helps students arrive mentally ready to learn.\n\n**Restorative Practices Over Punitive Measures**\nWhen conflicts arise (and they will), restorative conversations repair relationships in ways that detention never could. Questions like "What happened?", "Who was affected?", and "How can we make it right?" give students agency and teach accountability.\n\n**Celebrate the Small Wins**\nCreate systems to notice and celebrate positive behaviors and growth. I use shout-out boards, positive phone calls home, and public acknowledgment of effort and improvement. When students feel seen and valued, behavior issues decrease dramatically.\n\n**Be Authentic and Human**\nStudents respond to authenticity. Share appropriate stories from your life, admit when you make mistakes, and show genuine curiosity about their world. The best classroom communities are built on mutual respect and authentic relationship.',
   'building-classroom-community-first-year-guide',
   'Essential strategies for creating connection and community in your classroom',
   423, true),

  ('article2-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
   'The AI Teaching Assistant: Practical Uses for ChatGPT in Education',
   'Artificial intelligence tools like ChatGPT are transforming how teachers work—when used thoughtfully. After a year of experimentation, here are the most valuable applications I''ve found:\n\n**1. Differentiation Made Easier**\nGenerate three versions of the same text at different reading levels, create alternative explanations for complex concepts, or develop extension activities for advanced learners. Prompt example: "Rewrite this passage about photosynthesis at a 3rd grade, 5th grade, and 7th grade reading level."\n\n**2. Formative Assessment Questions**\nQuickly generate discussion questions, exit ticket prompts, or assessment items. I use: "Create 5 higher-order thinking questions about [topic] using Bloom''s Taxonomy."\n\n**3. Feedback Enhancement**\nWhen providing feedback on student work, AI can help you find the right words. Share the student work and ask for suggestions on constructive, growth-oriented feedback that highlights strengths and areas for improvement.\n\n**4. Lesson Hook Ideas**\nStuck on how to make a topic engaging? Ask for creative lesson hooks: "Suggest 3 engaging ways to introduce the concept of fractions to 4th graders."\n\n**5. Parent Communication**\nDraft clear, professional emails to parents. Provide context and ask for help with tone and clarity: "Help me write an email to parents about our upcoming field trip that addresses logistics and permission requirements."\n\n**Important Caveats**\n- Always fact-check AI output—it can be confidently wrong\n- Never input student names or identifying information\n- Use AI as a starting point, not a final product\n- Maintain your professional judgment and expertise\n- Be transparent with students about AI use\n\nAI won''t replace teachers, but teachers who use AI effectively will outperform those who don''t. The key is finding the right balance.',
   'ai-teaching-assistant-practical-uses-chatgpt',
   'How to leverage AI tools to save time and enhance your teaching',
   678, true),

  ('article3-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001',
   'Preventing Teacher Burnout: A Proactive Approach',
   'Teacher burnout isn''t inevitable—it''s preventable. After recovering from my own near-burnout experience, I''ve developed strategies that actually work:\n\n**Set Clear Boundaries Early**\nDecide your working hours and stick to them. I don''t check email after 6pm or on weekends except in true emergencies. Communicate these boundaries clearly: "I''m available for emails Monday-Friday, 7am-6pm. I respond within 24 hours during the school week."\n\n**Learn the Power of "No"**\nYou cannot serve on every committee, sponsor every club, and attend every event. Protect your time and energy for your core responsibilities: teaching students well and maintaining your own wellbeing. Practice saying: "I appreciate being asked, but I need to decline so I can maintain my effectiveness in my primary role."\n\n**Plan Your Prep Time**\nPrep periods disappear into email, copies, and interruptions unless you protect them. I schedule specific tasks: Monday is grading, Tuesday is next week''s planning, Wednesday is collaboration, Thursday is parent contact, Friday is organizing and resetting.\n\n**Build In Recovery Time**\nTeaching is emotionally and physically demanding. Schedule restorative activities the same way you schedule IEP meetings—they''re just as important. For me, that''s exercise three mornings before school and completely unplugging on Saturdays.\n\n**Create Efficiency Systems**\nDon''t reinvent the wheel weekly. Develop systems for recurring tasks: templates for common emails, standard classroom routines, rotating activities you can reuse. Every hour spent creating a system saves hours throughout the year.\n\n**Connect with Your "Why"**\nOn hard days, reconnect with why you became a teacher. Keep student thank-you notes, photos from successful activities, and reminders of the impact you''re making. This isn''t toxic positivity—it''s intentionally remembering your purpose when the day-to-day grind obscures it.\n\n**Seek Support Proactively**\nDon''t wait until you''re drowning to ask for help. Build a network of teacher friends who understand, find a mentor, consider therapy or coaching. Supporting your mental health isn''t a luxury—it''s a professional necessity.\n\nSustainable teaching careers require intentional self-care and boundary-setting. You can''t pour from an empty cup, and martyring yourself doesn''t serve your students.',
   'preventing-teacher-burnout-proactive-approach',
   'Sustainable strategies for long-term success in education',
   834, true);

-- Files
INSERT INTO files (id, uploader_id, board_id, title, description, file_url, file_type, file_size, download_count) VALUES
  ('file0001-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
   'Differentiation Strategies Cheat Sheet',
   'Quick reference guide for differentiating content, process, and product in any lesson',
   '/files/differentiation-cheat-sheet.pdf', 'pdf', 245000, 127),

  ('file0002-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
   'Classroom Management Toolbox',
   'Collection of attention signals, transition techniques, and behavior support strategies',
   '/files/classroom-management-toolbox.pdf', 'pdf', 389000, 203),

  ('file0003-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'dddddddd-dddd-dddd-dddd-dddddddddddd',
   'ChatGPT Prompts for Teachers',
   ' 50+ tested prompts for lesson planning, differentiation, and assessment creation',
   '/files/chatgpt-prompts-teachers.pdf', 'pdf', 156000, 412),

  ('file0004-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
   'Project-Based Learning Template',
   'Editable template for designing PBL units with driving questions, milestones, and rubrics',
   '/files/pbl-template.docx', 'doc', 98000, 156),

  ('file0005-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
   'Digital Tool Comparison Chart',
   'Side-by-side comparison of popular educational technology tools by category',
   '/files/digital-tool-comparison.pdf', 'pdf', 278000, 189),

  ('file0006-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000001', 'ffffffff-ffff-ffff-ffff-ffffffffffff',
   'Self-Care for Teachers Workbook',
   'Reflective activities and practical strategies for teacher wellness',
   '/files/self-care-workbook.pdf', 'pdf', 512000, 267);

-- Featured items for rolling banners
INSERT INTO featured_items (feature_type, item_id, sort_order, is_active) VALUES
  -- Featured boards
  ('board', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 1, true), -- AI in Education
  ('board', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2, true), -- Classroom Management
  ('board', 'ffffffff-ffff-ffff-ffff-ffffffffffff', 3, true), -- Teacher Wellness
  ('board', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 4, true), -- Lesson Planning
  ('board', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 5, true), -- Digital Tools

  -- Trending threads
  ('thread', 'thread03-0000-0000-0000-000000000003', 1, true), -- ChatGPT for lesson planning
  ('thread', 'thread05-0000-0000-0000-000000000005', 2, true), -- Managing burnout
  ('thread', 'thread15-0000-0000-0000-000000000015', 3, true), -- Teaching AI literacy
  ('thread', 'thread12-0000-0000-0000-000000000012', 4, true), -- Setting boundaries
  ('thread', 'thread09-0000-0000-0000-000000000009', 5, true), -- AI detection tools

  -- Featured news
  ('news', 'news0001-0000-0000-0000-000000000001', 1, true), -- AI Guidelines
  ('news', 'news0002-0000-0000-0000-000000000002', 2, true), -- PBL Study
  ('news', 'news0004-0000-0000-0000-000000000004', 3, true), -- Digital Literacy
  ('news', 'news0006-0000-0000-0000-000000000006', 4, true), -- Phonics debate

  -- Featured articles
  ('article', 'article2-0000-0000-0000-000000000002', 1, true), -- AI Teaching Assistant
  ('article', 'article3-0000-0000-0000-000000000003', 2, true), -- Preventing Burnout
  ('article', 'article1-0000-0000-0000-000000000001', 3, true); -- Classroom Community
