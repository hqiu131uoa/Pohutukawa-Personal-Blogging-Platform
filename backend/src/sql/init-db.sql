-- Enable foreign key constraints
PRAGMA foreign_keys = ON;

-- Drop tables if they exist
DROP TABLE IF EXISTS likes;
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS articles;
DROP TABLE IF EXISTS users;

-- Create users table
CREATE TABLE users (
    id integer NOT NULL PRIMARY KEY,
    firstName varchar(50),
    lastName varchar(50),
    passwordHash TEXT NOT NULL,
    username varchar(50) NOT NULL UNIQUE,
    dob DATE,
    description varchar(500),
    avatarUrl TEXT,
    isAdmin BOOLEAN DEFAULT 0,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create articles table
CREATE TABLE articles (
    id integer NOT NULL PRIMARY KEY,
    article_title varchar(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT NULL,
    user_name varchar(50),
    user_id integer NOT NULL,
    content TEXT,  -- add the content (HTML format)
    cover_url TEXT DEFAULT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create comments table (Fixed `article_id` type)
CREATE TABLE comments (
    id integer NOT NULL PRIMARY KEY,
    content TEXT NOT NULL,
    parent_comment_id integer DEFAULT NULL, -- Allow NULL for root-level comments
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_id integer NOT NULL,
    article_id integer NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (article_id) REFERENCES articles(id),
    FOREIGN KEY (parent_comment_id) REFERENCES comments(id) ON DELETE CASCADE
);



-- Create likes table
-- CREATE TABLE likes (
--     user_id integer,
--     article_id integer,
--     PRIMARY KEY (user_id, article_id),
--     FOREIGN KEY (article_id) REFERENCES articles(id),
--     FOREIGN KEY (user_id) REFERENCES users(id)
-- );

CREATE TABLE likes (
    id integer NOT NULL PRIMARY KEY, 
    user_id integer NOT NULL,           
    article_id integer DEFAULT NULL,     
    comment_id integer DEFAULT NULL,     
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
    FOREIGN KEY (comment_id) REFERENCES comments(id) ON DELETE CASCADE,
    CONSTRAINT unique_like_per_object UNIQUE (user_id, article_id, comment_id) 
);


-- Insert users
INSERT INTO users (id, firstName, lastName, passwordHash, username, dob, description, avatarUrl, isAdmin) VALUES
(1, 'John', 'Doe', 'hashed_password_1', 'johndoe', '1990-01-15', 'A software engineer who loves to code.', '/avatars/icon-default.png', 0),
(2, 'Jane', 'Smith', 'hashed_password_2', 'janesmith', '1985-07-22', 'A designer passionate about creating beautiful interfaces.', '/avatars/icon-linkedin.png', 0),
(3, 'Alice', 'Brown', 'hashed_password_3', 'alicebrown', '1992-03-10', 'A product manager with a knack for innovation.', '/avatars/icon-tiktok.png', 0),
(4, 'Bob', 'Johnson', 'hashed_password_4', 'bobjohnson', '1988-12-05', 'An enthusiastic developer and part-time gamer.', '/avatars/icon-twitter.png', 1),
(5, 'Emily', 'Davis', 'hashed_password_5', 'emilydavis', '1995-11-03', 'A full-stack developer who enjoys solving problems.', '/avatars/icon-youtube.png', 0),
(6, 'Michael', 'Wilson', 'hashed_password_6', 'michaelwilson', '1987-06-25', 'A DevOps engineer who automates everything.', '/avatars/icon-devops.png', 0),
(7, 'Sophia', 'Martinez', 'hashed_password_7', 'sophiamartinez', '1993-09-14', 'A cybersecurity expert passionate about online privacy.', '/avatars/icon-security.png', 0),
(8, 'Daniel', 'Lee', 'hashed_password_8', 'daniellee', '1990-04-08', 'A blockchain enthusiast building decentralized apps.', '/avatars/icon-blockchain.png', 0),
(9, 'Olivia', 'Anderson', 'hashed_password_9', 'oliviaanderson', '1989-02-18', 'A data scientist who loves crunching numbers.', '/avatars/icon-datascience.png', 0),
(10, 'James', 'Taylor', 'hashed_password_10', 'jamestaylor', '1994-08-30', 'A cloud architect designing scalable infrastructure.', '/avatars/icon-cloud.png', 1);

-- Insert articles

INSERT INTO articles (id, article_title, created_at, user_name, user_id, content) VALUES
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


-- Insert Level 1 Comments (root comments, parent_comment_id = NULL)
INSERT INTO comments (id, content, parent_comment_id, created_at, user_id, article_id) VALUES
(1, 'Great article!', NULL, '2025-01-06 10:15:00', 1, 1),
(2, 'I disagree with this point.', NULL, '2025-01-06 11:30:00', 2, 1),
(3, 'Nice explanation, thanks!', NULL, '2025-01-07 12:45:00', 3, 2),
(4, 'Interesting take on AI!', NULL, '2025-01-07 14:00:00', 4, 3),
(5, 'Good insights, would love to read more.', NULL, '2025-01-07 15:30:00', 5, 4);

-- Insert Level 2 Comments (Replies to Level 1 Comments)
INSERT INTO comments (id, content, parent_comment_id, created_at, user_id, article_id) VALUES
(6, 'Why do you disagree?', 2, '2025-01-07 17:00:00', 6, 1),
(7, 'I found the same issue!', 2, '2025-01-07 18:30:00', 7, 1),
(8, 'Thanks for the feedback!', 3, '2025-01-07 19:00:00', 8, 2),
(9, 'I see your point.', 4, '2025-01-07 19:30:00', 9, 3),
(10, 'Interesting thought, agree to some extent.', 5, '2025-01-07 20:00:00', 10, 4);

-- Insert Level 3 Comments (Replies to Level 2 Comments)
INSERT INTO comments (id, content, parent_comment_id, created_at, user_id, article_id) VALUES
(11, 'Let’s discuss in detail.', 6, '2025-01-07 23:00:00', 1, 1),
(12, 'Totally agree with you!', 7, '2025-01-07 23:30:00', 2, 1),
(13, 'I’d love to hear more from you!', 8, '2025-01-08 00:00:00', 3, 2);

-- Insert likes
INSERT INTO likes (user_id, article_id) VALUES
(1, 1), (2, 1), (3, 2), (4, 2), (5, 3), (6, 4), (7, 5);











