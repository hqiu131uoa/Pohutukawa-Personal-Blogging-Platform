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
(1, 'The Future of Artificial Intelligence', '2025-01-10', 'Alice', 1, 
 '<p><strong>Artificial Intelligence</strong> is transforming the world at an unprecedented pace. 
  From <em>machine learning</em> to <em>natural language processing</em>, AI is influencing every industry.</p>
  <blockquote>"AI is not just about automation, but about augmenting human capabilities."</blockquote>
  <img src="https://source.unsplash.com/800x500/?ai,technology" alt="AI Innovation Image" />'),

(2, 'The Role of Online Education in 2025', '2025-02-05', 'Bob', 2, 
 '<p>Online education is becoming <em>more interactive</em> and <strong>personalized</strong> than ever before.</p>
  <ul>
    <li>AI-powered tutors help students learn efficiently.</li>
    <li>VR classrooms provide immersive learning experiences.</li>
  </ul>
  <img src="https://source.unsplash.com/800x500/?online,education" alt="Online Education Image" />'),

(3, 'Cryptocurrency and Global Economy', '2025-03-12', 'Charlie', 3, 
 '<p>Bitcoin and Ethereum continue to <strong>redefine financial transactions</strong>. 
  But is the world ready for a fully decentralized economy?</p>
  <p><em>Regulation</em> and <em>adoption</em> remain the key challenges.</p>
  <img src="https://source.unsplash.com/800x500/?cryptocurrency,economy" alt="Cryptocurrency Image" />'),

(4, '5G and the Next Wave of Connectivity', '2025-04-18', 'Diana', 4, 
 '<p>The advent of <strong>5G technology</strong> is ushering in a new era of connectivity. 
  Faster speeds, <em>lower latency</em>, and enhanced reliability will transform industries.</p>
  <img src="https://source.unsplash.com/800x500/?5g,network" alt="5G Network Image" />'),

(5, 'The Rise of EdTech Startups', '2025-05-22', 'Ethan', 5, 
 '<p>Education technology (<strong>EdTech</strong>) is booming. 
  From AI-powered assessments to gamified learning, students have more tools than ever before.</p>
  <p><em>Investment in EdTech startups</em> has reached record highs in 2025.</p>
  <img src="https://source.unsplash.com/800x500/?edtech,startup" alt="EdTech Innovation Image" />'),

(6, 'Quantum Computing: Hype or Reality?', '2025-06-15', 'Fiona', 6, 
 '<p>Quantum computing promises to solve problems <strong>impossible for classical computers</strong>. 
  But will it live up to expectations?</p>
  <blockquote>"We are still in the early days, but the progress is undeniable."</blockquote>
  <img src="https://source.unsplash.com/800x500/?quantum,computer" alt="Quantum Computing Image" />'),

(7, 'Remote Work and Digital Nomad Lifestyle', '2025-07-08', 'George', 7, 
 '<p>As companies embrace <strong>remote work</strong>, digital nomads are redefining the workforce.</p>
  <p>With <em>flexible hours</em> and <em>global work opportunities</em>, the traditional office is fading.</p>
  <img src="https://source.unsplash.com/800x500/?remote,work" alt="Remote Work Image" />'),

(8, 'The Impact of Automation on Jobs', '2025-08-20', 'Hannah', 8, 
 '<p>As <strong>automation and AI</strong> continue to advance, millions of jobs are at risk.</p>
  <ul>
    <li>Which industries will be affected the most?</li>
    <li>How can workers adapt to this changing landscape?</li>
  </ul>
  <img src="https://source.unsplash.com/800x500/?automation,jobs" alt="Automation Impact Image" />'),

(9, 'Blockchain Beyond Cryptocurrencies', '2025-09-05', 'Isaac', 9, 
 '<p>Blockchain is not just for Bitcoin. Industries like <em>healthcare</em>, <em>supply chain</em>, and <em>voting systems</em> 
  are adopting this revolutionary technology.</p>
  <img src="https://source.unsplash.com/800x500/?blockchain,technology" alt="Blockchain Image" />'),

(10, 'The Future of Space Exploration', '2025-10-11', 'Julia', 10, 
 '<p>With <strong>SpaceX, NASA</strong>, and <strong>Blue Origin</strong> pushing boundaries, interplanetary travel might become a reality.</p>
  <blockquote>"Mars colonization could happen within our lifetime."</blockquote>
  <img src="https://source.unsplash.com/800x500/?space,exploration" alt="Space Exploration Image" />');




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


