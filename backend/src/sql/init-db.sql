-- TODO Replace this SQL initialization script with an init script for your own database schema.

DROP TABLE IF EXISTS likes;
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS articles;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id integer NOT NULL PRIMARY KEY,
    firstName varchar(50),
    lastName varchar(50),
    email varchar (100),
    passwordHash TEXT NOT NULL,
    username varchar(50) NOT NULL UNIQUE,
    dob DATE,
    description varchar(500)
);


INSERT INTO users (id, firstName, lastName, email, passwordHash, username, dob, description) VALUES
('1','Alice', 'Johnson', 'alice.johnson@example.com', 'hashedpass1', 'alicej', '1990-05-12', 'Tech enthusiast and avid reader.'),
('2','Bob', 'Smith', 'bob.smith@example.com', 'hashedpass2', 'bobsmith', '1988-09-23', 'Loves hiking and outdoor adventures.'),
('3','Charlie', 'Davis', 'charlie.davis@example.com', 'hashedpass3', 'charlied', '1995-02-17', 'Passionate about music and photography.'),
('4','Diana', 'Garcia', 'diana.garcia@example.com', 'hashedpass4', 'dianag', '1992-11-05', 'Enjoys cooking and traveling the world.'),
('5','Ethan', 'Martinez', 'ethan.martinez@example.com', 'hashedpass5', 'ethanm', '1993-07-30', 'Tech entrepreneur and startup founder.'),
('6','Fiona', 'Brown', 'fiona.brown@example.com', 'hashedpass6', 'fionab', '1991-06-14', 'Coffee lover and bookworm.'),
('7','George', 'Wilson', 'george.wilson@example.com', 'hashedpass7', 'georgew', '1989-04-25', 'Passionate about AI and robotics.'),
('8','Hannah', 'Taylor', 'hannah.taylor@example.com', 'hashedpass8', 'hannaht', '1994-12-03', 'Yoga instructor and wellness advocate.'),
('9','Isaac', 'Anderson', 'isaac.anderson@example.com', 'hashedpass9', 'isaaca', '1996-08-19', 'Avid gamer and tech reviewer.'),
('10','Julia', 'Thomas', 'julia.thomas@example.com', 'hashedpass10', 'juliat', '1997-03-22', 'Writer and aspiring novelist.'),
('11','Kevin', 'White', 'kevin.white@example.com', 'hashedpass11', 'kevinw', '1990-10-10', 'Enjoys programming and cybersecurity.'),
('12','Laura', 'Harris', 'laura.harris@example.com', 'hashedpass12', 'laurah', '1992-01-08', 'Passionate about environmental sustainability.'),
('13','Michael', 'Clark', 'michael.clark@example.com', 'hashedpass13', 'michaelc', '1987-09-15', 'Sports fanatic and fitness trainer.'),
('14','Natalie', 'Lewis', 'natalie.lewis@example.com', 'hashedpass14', 'nataliel', '1993-06-28', 'Loves painting and digital art.'),
('15','Oliver', 'Young', 'oliver.young@example.com', 'hashedpass15', 'olivery', '1995-12-17', 'Crypto investor and blockchain expert.'),
('16','Paige', 'Allen', 'paige.allen@example.com', 'hashedpass16', 'paigea', '1991-07-07', 'Enjoys writing poetry and fiction.'),
('17','Quentin', 'Scott', 'quentin.scott@example.com', 'hashedpass17', 'quentins', '1994-05-29', 'Tech blogger and gadget reviewer.'),
('18','Rachel', 'King', 'rachel.king@example.com', 'hashedpass18', 'rachelk', '1996-02-11', 'Loves animals and works as a vet.'),
('19','Samuel', 'Wright', 'samuel.wright@example.com', 'hashedpass19', 'samuelw', '1988-08-09', 'Data scientist and AI researcher.'),
('20','Tina', 'Lopez', 'tina.lopez@example.com', 'hashedpass20', 'tinal', '1990-11-21', 'Food blogger and restaurant critic.');


CREATE TABLE articles (
    id integer NOT NULL PRIMARY KEY,
    article_title varchar(50)  NOT NULL,
    date DATE,
    user_name varchar(50),
    user_id integer ,
    content TEXT,  -- add the content(html format)
    FOREIGN KEY (user_id) REFERENCES users(id)
);


INSERT INTO articles (id, article_title, date, user_name, user_id, content) VALUES
(1, 'The Future of AI: 2025 and Beyond', '2025-07-10', 'Alice', 1, 
 '<p>The world of <strong>Artificial Intelligence</strong> is evolving at a rapid pace.</p>
  <p>By 2025, we can expect <em>AI-powered assistants</em> to be even more advanced, automating complex tasks.</p>
  <p>Will machines ever surpass human intelligence? The debate continues.</p>'),

(2, 'Quantum Computing: Breaking Encryption?', '2025-07-12', 'Bob', 2, 
 '<p>Quantum computing is no longer science fiction.</p>
  <p>With <strong>Shor’s Algorithm</strong>, traditional encryption methods are at risk.</p>
  <p>Researchers are working on <em>post-quantum cryptography</em> to counter these challenges.</p>'),

(3, 'AI-Powered Robotics: The Next Industrial Revolution', '2025-07-15', 'Charlie', 3, 
 '<p>Factories worldwide are adopting <strong>autonomous robots</strong> to enhance productivity.</p>
  <p>These AI-driven machines can <em>self-learn</em> and optimize workflows.</p>
  <p>Will they replace human workers, or create new opportunities?</p>'),

(4, 'Neural Networks: How They Learn', '2025-07-18', 'Diana', 4, 
 '<p>Neural networks mimic human brains but work differently.</p>
  <p>Through <strong>deep learning</strong>, they refine patterns and predictions.</p>
  <p>Check out the key differences between <em>supervised</em> and <em>unsupervised learning</em>.</p>'),

(5, 'ChatGPT: The Rise of Conversational AI', '2025-07-20', 'Ethan', 5, 
 '<p>AI-driven chatbots have revolutionized online interactions.</p>
  <p><strong>Natural Language Processing (NLP)</strong> allows machines to understand human conversations.</p>
  <p><em>But can AI truly understand emotions?</em> The debate is ongoing.</p>'),

(6, 'Self-Driving Cars: Are They Safe Enough?', '2025-07-22', 'Fiona', 6, 
 '<p>Autonomous vehicles are getting closer to reality.</p>
  <p>Companies like <strong>Tesla</strong> and <strong>Waymo</strong> are leading the charge.</p>
  <p>But ethical questions about <em>accidents and responsibility</em> remain unanswered.</p>'),

(7, 'AI in Healthcare: Revolutionizing Medicine', '2025-07-24', 'George', 7, 
 '<p>AI is transforming healthcare with <strong>faster diagnoses</strong> and <em>personalized treatments</em>.</p>
  <p>From detecting cancer early to AI-assisted surgeries, the future looks promising.</p>
  <p>But what about <em>privacy concerns</em>?</p>'),

(8, 'The Metaverse: Blurring Virtual and Real Worlds', '2025-07-26', 'Hannah', 8, 
 '<p>The <strong>Metaverse</strong> is no longer just a concept.</p>
  <p>With VR and AR, users can <em>live digital experiences</em> beyond imagination.</p>
  <p>Is this the next internet revolution?</p>'),

(9, 'AI in Gaming: Creating Smart NPCs', '2025-07-28', 'Isaac', 9, 
 '<p>Gaming is being revolutionized by AI-driven NPCs.</p>
  <p><strong>Machine learning algorithms</strong> create characters that adapt to player behavior.</p>
  <p>Will AI make games truly unpredictable?</p>'),

(10, 'Cybersecurity in the Age of AI', '2025-07-30', 'Julia', 10, 
 '<p>With AI, cyberattacks are becoming <strong>more sophisticated</strong>.</p>
  <p>But AI also helps in <em>detecting threats</em> faster than ever.</p>
  <p>The battle between AI attackers and defenders continues.</p>'),

(11, 'Ethical AI: Can We Trust Machines?', '2025-08-02', 'Kevin', 11, 
 '<p>As AI grows smarter, ethical concerns increase.</p>
  <p>Who is responsible for <strong>AI decision-making</strong>?</p>
  <p>We must build AI that is <em>transparent and accountable</em>.</p>'),

(12, 'AI Art: Creativity or Algorithm?', '2025-08-05', 'Laura', 12, 
 '<p>AI-generated art is making waves.</p>
  <p><strong>Deep learning</strong> models can now create stunning images and music.</p>
  <p>Is this <em>real creativity</em>, or just complex pattern recognition?</p>'),

(13, 'AI in Space Exploration: The Future of NASA', '2025-08-08', 'Michael', 13, 
 '<p>AI is playing a crucial role in <strong>space exploration</strong>.</p>
  <p>From analyzing planetary data to <em>autonomous space rovers</em>, the potential is limitless.</p>
  <p>Will AI help us discover extraterrestrial life?</p>'),

(14, 'AI-Powered Code Generation: Will Programmers Be Replaced?', '2025-08-10', 'Natalie', 14, 
 '<p>Tools like <strong>GitHub Copilot</strong> are revolutionizing coding.</p>
  <p>AI-generated code is becoming more reliable, but does it replace human programmers?</p>
  <p>Or is it just an <em>advanced assistant</em>?</p>');



CREATE TABLE comments (
    id integer NOT NULL PRIMARY KEY,
    content varchar(50),
    parent_comment_id integer ,
    time TIME,
    date DATE,
    user_id integer ,
    article_id interger ,
    FOREIGN KEY (user_id ) REFERENCES users(id),
    FOREIGN KEY (article_id ) REFERENCES articles( id)
    FOREIGN KEY (parent_comment_id) REFERENCES comments(id)
);


-- Level 1 Comments (directly on articles)
INSERT INTO comments (content, parent_comment_id, time, date, user_id, article_id) VALUES
('Great article!', NULL, '10:15:00', '2025-01-06', 1, 1),
('I disagree with this point.', NULL, '11:30:00', '2025-01-06', 2, 1),
('Nice explanation, thanks!', NULL, '12:45:00', '2025-01-07', 3, 2),
('Interesting take on AI!', NULL, '14:00:00', '2025-01-07', 4, 3),
('Good insights, would love to read more.', NULL, '15:30:00', '2025-01-07', 5, 4),
('I’m not sure I agree with your stance.', NULL, '16:00:00', '2025-01-07', 6, 5),
('Great information about Quantum Computing!', NULL, '16:30:00', '2025-01-08', 7, 6);

-- Level 2 Comments (Replies to Level 1 Comments)
INSERT INTO comments (content, parent_comment_id, time, date, user_id, article_id) VALUES
('Why do you disagree?', 2, '17:00:00', '2025-01-07', 8, 1),
('I found the same issue!', 2, '18:30:00', '2025-01-07', 9, 1),
('Thanks for the feedback!', 3, '19:00:00', '2025-01-07', 10, 2),
('I see your point.', 4, '19:30:00', '2025-01-07', 11, 3),
('Interesting thought, agree to some extent.', 5, '20:00:00', '2025-01-07', 12, 4),
('Let’s discuss this more in depth.', 6, '21:00:00', '2025-01-07', 13, 5),
('Great to hear your thoughts!', 7, '22:00:00', '2025-01-08', 14, 6);

-- Level 3 Comments (Replies to Level 2 Comments)
INSERT INTO comments (content, parent_comment_id, time, date, user_id, article_id) VALUES
('Let’s discuss in detail.', 8, '23:00:00', '2025-01-07', 15, 1),
('Totally agree with you!', 9, '23:30:00', '2025-01-07', 16, 1),
('I’d love to hear more from you!', 10, '00:00:00', '2025-01-08', 17, 2),
('We can explore that in future articles!', 11, '00:30:00', '2025-01-08', 18, 3),
('We should write a joint piece on this topic.', 12, '01:00:00', '2025-01-08', 19, 4),
('Absolutely, we should explore this deeper!', 13, '01:30:00', '2025-01-08', 20, 5),
('Happy to help! Keep the conversation going.', 14, '02:00:00', '2025-01-08', 1, 6);


CREATE TABLE likes (
    user_id integer,
    article_id integer,
    PRIMARY KEY (user_id,article_id),
    FOREIGN KEY (article_id) REFERENCES articles(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);


INSERT INTO likes (user_id, article_id) VALUES
(1, 1), (2, 1), (3, 2), (4, 2), (5, 3), (6, 4), (7, 5),
(8, 6), (9, 7), (10, 8), (11, 9), (12, 10), (13, 11),
(14, 12), (15, 13), (16, 14), (17, 15), (18, 16),
(19, 17), (20, 18), (1, 19), (2, 20);


