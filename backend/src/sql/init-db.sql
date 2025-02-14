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
    subscribed_id JSON DEFAULT '[]',  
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
(1, 'John', 'Doe', 'hashed_password_1', 'johndoe', '1990-01-15', 'A software engineer who loves to code.', 'http://localhost:3000/images/uploads/icon-default.png', 0),
(2, 'Jane', 'Smith', 'hashed_password_2', 'janesmith', '1985-07-22', 'A designer passionate about creating beautiful interfaces.', 'http://localhost:3000/images/uploads/icon-linkedin.png', 0),
(3, 'Alice', 'Brown', 'hashed_password_3', 'alicebrown', '1992-03-10', 'A product manager with a knack for innovation.', 'http://localhost:3000/images/uploads/icon-tiktok.png', 0),
(4, 'Bob', 'Johnson', 'hashed_password_4', 'bobjohnson', '1988-12-05', 'An enthusiastic developer and part-time gamer.', 'http://localhost:3000/images/uploads/icon-twitter.png', 1),
(5, 'Emily', 'Davis', 'hashed_password_5', 'emilydavis', '1995-11-03', 'A full-stack developer who enjoys solving problems.', 'http://localhost:3000/images/uploads/icon-youtube.png', 0),
(6, 'Michael', 'Wilson', 'hashed_password_6', 'michaelwilson', '1987-06-25', 'A DevOps engineer who automates everything.', 'http://localhost:3000/images/uploads/icon-devops.png', 0),
(7, 'Sophia', 'Martinez', 'hashed_password_7', 'sophiamartinez', '1993-09-14', 'A cybersecurity expert passionate about online privacy.', 'http://localhost:3000/images/uploads/icon-security.png', 0),
(8, 'Daniel', 'Lee', 'hashed_password_8', 'daniellee', '1990-04-08', 'A blockchain enthusiast building decentralized apps.', 'http://localhost:3000/images/uploads/icon-blockchain.png', 0),
(9, 'Olivia', 'Anderson', 'hashed_password_9', 'oliviaanderson', '1989-02-18', 'A data scientist who loves crunching numbers.', 'http://localhost:3000/images/uploads/icon-datascience.png', 0),
(10, 'James', 'Taylor', 'hashed_password_10', 'jamestaylor', '1994-08-30', 'A cloud architect designing scalable infrastructure.', 'http://localhost:3000/images/uploads/icon-cloud.png', 1),
(11,'Admin','User','$argon2id$v=19$m=65536,t=3,p=4$wQk6DVEiAI5Hlxc5H9M8cA$XfSxW5ZvVWHRO2IEaDkqTsTnjIPAOq53FmwbCMPr5DM','admin','1989-06-04','Admin for management','http://localhost:3000/images/uploads/icon-tiktok.png',1), 
(12, 'Demo', 'User', '$argon2id$v=19$m=65536,t=3,p=4$k/uXplSD0KQbnEBsVGuRvw$PGBNsjjhH3LgsMs1+UwtYE6pXDaeKOjP8faM5hoEs6M', 'example', '2007-02-01', 'A writer who likes writing', 'http://localhost:3000/images/uploads/icon-default.png',0);


-- Insert articles

INSERT INTO articles (id, article_title, created_at, user_name, user_id, content, cover_url) VALUES 
(1, 'The Future of Artificial Intelligence', '2025-01-10', 'alicebrown', 3, 
'<p><strong>Artificial Intelligence</strong> is rapidly changing the world. In recent years, advancements in machine learning, neural networks, and data analytics have enabled machines to perform tasks that were once thought to be exclusive to human intelligence. Researchers and engineers are working tirelessly to improve algorithms and computing power, making AI a central part of modern technology.</p>
<p>The future of AI is both exciting and challenging. As technology continues to evolve, ethical considerations, data privacy, and the impact on the workforce become increasingly important. Many experts believe that AI will revolutionize industries such as healthcare, finance, and transportation, driving innovation and improving quality of life. However, with great power comes great responsibility, and it is essential for society to address potential risks and establish robust guidelines.</p>
<p>Furthermore, the integration of AI into everyday life promises to bring about significant changes in how we interact with technology. From smart homes and autonomous vehicles to personalized medicine and intelligent virtual assistants, the possibilities are endless. Collaboration between policymakers, technologists, and educators will be critical to harnessing the benefits of AI while mitigating its challenges. As we look ahead, the journey towards a future dominated by artificial intelligence continues to inspire innovation and debate in equal measure.</p>
<p>In addition, investments in AI research have grown exponentially, leading to breakthroughs that were unimaginable a decade ago. Companies around the globe are deploying AI-driven solutions to optimize operations, enhance customer experiences, and create new business models. Educational institutions are adapting their curricula to prepare the next generation for a future where AI plays an integral role. The debate over the regulation of AI intensifies as governments and international organizations work together to develop frameworks that balance innovation with societal well-being.</p>', 
'http://localhost:3000/images/uploads/cover1.jpg'),

(2, 'The Role of Online Education in 2025', '2025-02-05', 'bobjohnson', 4, 
'<p>Online education has evolved into a dynamic and interactive learning environment. With the advent of advanced technologies, virtual classrooms have become more immersive, enabling students to access a wealth of resources from anywhere in the world. The integration of video conferencing, real-time collaboration tools, and digital libraries has transformed the way educators deliver content.</p>
<p>In 2025, online education is not just about transferring knowledge but also about fostering critical thinking and creativity. Adaptive learning platforms and artificial intelligence are personalizing the educational experience, ensuring that each student receives tailored instruction that meets their unique needs. This transformation has made education more inclusive and accessible, breaking down geographical and economic barriers.</p>
<p>Moreover, the rise of online education has led to the creation of new pedagogical models that emphasize experiential learning and practical application. Interactive simulations, virtual labs, and project-based assignments allow students to apply theoretical concepts in real-world scenarios. Educators are continually refining their approaches to engage learners and improve outcomes.</p>
<p>With significant investments from both public and private sectors, the future of online education looks promising. As institutions innovate and adapt, technology-driven learning will continue to expand, offering opportunities for lifelong learning and professional development. This evolution is reshaping the educational landscape and making learning a continuous, evolving journey.</p>', 
'http://localhost:3000/images/uploads/cover2.jpg'),

(3, 'Cryptocurrency and Global Economy', '2025-03-12', 'johndoe', 12, 
'<p>Cryptocurrency has emerged as a disruptive force in the global economy. Digital currencies powered by blockchain technology challenge traditional financial systems by offering decentralized and secure alternatives to conventional money. The growing popularity of cryptocurrencies has sparked intense debates about their potential to revolutionize financial transactions.</p>
<p>As governments and financial institutions grapple with the implications of digital currencies, there is a growing recognition of both the opportunities and risks they present. Cryptocurrencies offer faster, more secure, and cost-effective methods of transferring value across borders, yet issues such as regulatory uncertainty and market volatility remain significant challenges.</p>
<p>The global economy is witnessing a paradigm shift as businesses and consumers begin to embrace digital currencies. Innovations in payment systems, investment strategies, and financial technologies are driving this change, paving the way for a more interconnected and efficient economic landscape. Experts are closely monitoring these developments, anticipating a redefinition of wealth creation and distribution.</p>
<p>Furthermore, the evolution of cryptocurrency is prompting a re-examination of the fundamental principles of money and value exchange. As blockchain technology matures, its applications extend beyond finance into sectors such as supply chain management, healthcare, and governance. The journey of cryptocurrency is still in its early stages, and its long-term impact remains a topic of lively discussion and research.</p>', 
'http://localhost:3000/images/uploads/cover3.jpg'),

(4, '5G and the Next Wave of Connectivity', '2025-04-18', 'janesmith', 2, 
'<p>The rollout of 5G technology is heralding a new era of connectivity. With significantly faster speeds, lower latency, and enhanced reliability, 5G is set to transform how we communicate and interact with technology. This next generation of mobile networks is not only improving consumer experiences but also driving innovation across various industries.</p>
<p>5G is poised to revolutionize sectors such as healthcare, transportation, and manufacturing by enabling real-time data transmission and supporting the Internet of Things. The technology facilitates smart cities, autonomous vehicles, and advanced robotics, making processes more efficient and responsive. Businesses are investing heavily in 5G infrastructure to remain competitive in a rapidly evolving digital landscape.</p>
<p>Moreover, the global adoption of 5G is sparking a wave of innovation in mobile applications and services. Enhanced connectivity is enabling breakthroughs in augmented reality, virtual reality, and cloud computing, which lead to immersive experiences and new business models. Researchers are exploring the potential of 5G to bridge the digital divide and drive economic growth.</p>
<p>While the promise of 5G is immense, its deployment also brings challenges such as network security, spectrum management, and infrastructure investment. Policymakers and industry leaders are working collaboratively to address these issues, ensuring that 5G technology is deployed to maximize benefits while mitigating risks.</p>', 
'http://localhost:3000/images/uploads/cover4.jpg'),

(5, 'The Rise of EdTech Startups', '2025-05-22', 'emilydavis', 5, 
'<p>The education technology sector is experiencing a surge in innovation driven by the rise of EdTech startups. These companies leverage modern technology to create engaging and effective learning experiences, transforming traditional educational models. Innovative platforms, interactive tools, and AI-driven tutoring systems are redefining how knowledge is delivered and consumed.</p>
<p>As digital transformation takes hold, the education landscape is becoming more dynamic and accessible. Startups are introducing solutions that cater to diverse learning needs, enabling personalized instruction and bridging gaps in traditional teaching methods. This innovation enhances student engagement and provides educators with powerful tools to improve outcomes.</p>
<p>Investment in EdTech has reached unprecedented levels as venture capitalists recognize the growth potential of this sector. The blend of advanced technology, creative pedagogy, and a focus on accessibility propels EdTech startups to the forefront of the educational revolution. Their efforts are reshaping how education is delivered in the digital age.</p>
<p>The rise of EdTech is also fostering collaboration among educators, technologists, and policymakers. Together they address challenges and share best practices, leading to the development of robust, scalable solutions that meet the demands of a rapidly changing world. This transformation promises lasting benefits for learners and society as a whole.</p>', 
'http://localhost:3000/images/uploads/cover5.jpg'),

(6, 'Quantum Computing: Hype or Reality?', '2025-06-15', 'michaelwilson', 12, 
'<p>Quantum computing represents a radical shift in computational capabilities, promising to solve problems that are intractable for classical computers. By harnessing quantum mechanics principles such as superposition and entanglement, quantum computers can process vast amounts of information simultaneously. This potential has generated significant excitement among scientists and industry leaders alike.</p>
<p>Despite the hype, quantum computing remains in its infancy, with many challenges yet to overcome. Developing stable and scalable quantum systems involves tackling issues related to error correction, coherence, and hardware limitations. Researchers are exploring innovative approaches to build practical quantum machines capable of solving real-world problems.</p>
<p>The implications of quantum computing extend well beyond scientific research. Industries such as cryptography, drug discovery, and financial modeling stand to benefit greatly from quantum computational power. As the technology matures, it is expected to revolutionize fields that depend on complex data analysis and optimization.</p>
<p>The race to achieve quantum supremacy has sparked global collaboration and fierce competition. Governments and private companies are investing heavily in quantum research, each striving to be at the forefront of this technological revolution. Although challenges remain, the promise of quantum computing continues to fuel debate about its long-term societal impact.</p>', 
'http://localhost:3000/images/uploads/cover6.jpg'),

(7, 'Remote Work and Digital Nomad Lifestyle', '2025-07-08', 'sophiamartinez', 7, 
'<p>The shift towards remote work has fundamentally transformed how people approach their careers and lifestyles. Advances in communication technologies and flexible work arrangements have enabled professionals to embrace a digital nomad lifestyle, breaking free from traditional office constraints. This evolution offers increased autonomy, improved work-life balance, and the freedom to work from anywhere.</p>
<p>Remote work enables individuals to reduce commuting times, boost productivity, and tap into a global community of like-minded professionals. Companies adopting hybrid models benefit from increased creativity and collaboration, while employees enjoy the flexibility to design their own schedules. This transformation is reshaping traditional work environments.</p>
<p>Technological innovations such as cloud computing, real-time collaboration tools, and virtual meeting platforms have further fueled this change. These tools allow teams to work seamlessly across different time zones and geographical locations, ensuring continuous productivity. As a result, remote work is no longer a temporary trend but a permanent shift in the modern workforce.</p>
<p>The rise of remote work is also influencing urban development, travel, and cultural exchange. Digital nomads contribute to local economies as they explore new destinations, fostering a global exchange of ideas and opportunities. This paradigm shift promises to create a more interconnected and flexible world of work.</p>', 
'http://localhost:3000/images/uploads/cover7.jpg'),

(8, 'The Impact of Automation on Jobs', '2025-08-20', 'daniellee', 8, 
'<p>Automation is rapidly transforming industries by replacing manual processes with advanced technologies. The integration of robotics, artificial intelligence, and machine learning is streamlining operations and boosting efficiency. This shift towards automation is reshaping job markets, creating new opportunities while challenging traditional roles.</p>
<p>Although automation offers significant productivity gains and cost reductions, it also raises concerns about job displacement and the need for workforce retraining. Many sectors are experiencing a decline in conventional roles, prompting governments and businesses to invest in upskilling programs that prepare workers for the digital era.</p>
<p>The impact of automation extends beyond individual industries, influencing economic growth, income distribution, and social stability. As technological advances continue, experts debate the benefits of increased efficiency versus the risks of widespread unemployment and societal disruption.</p>
<p>In response, collaboration among educators, policymakers, and industry leaders is essential. By investing in education and retraining programs, society can mitigate the negative effects of automation while capitalizing on its benefits. The future of work will be defined by balancing technological innovation with human adaptability.</p>', 
'http://localhost:3000/images/uploads/cover8.jpg'),

(9, 'Blockchain Beyond Cryptocurrencies', '2025-09-05', 'oliviaanderson', 9, 
'<p>Blockchain technology has emerged as a groundbreaking innovation with applications far beyond cryptocurrencies. At its core, blockchain provides a decentralized and transparent ledger system that ensures data integrity and security. This technology is being adopted across industries such as supply chain management, healthcare, and finance, where trust and transparency are paramount.</p>
<p>One of the major advantages of blockchain is its ability to eliminate intermediaries, thereby reducing costs and streamlining processes. By offering a secure method for recording transactions, blockchain facilitates real-time tracking and accountability. This capability is transforming how organizations manage assets and share information.</p>
<p>Furthermore, blockchain is spurring a new wave of innovation with decentralized applications and smart contracts. These developments enable automated, secure, and efficient systems that operate without central oversight. As businesses explore blockchain integration, they are unlocking new opportunities for digital transformation and operational efficiency.</p>
<p>Despite its promise, blockchain adoption faces challenges such as scalability, regulatory uncertainty, and interoperability. Ongoing research and collaboration are addressing these issues, paving the way for broader implementation. The evolution of blockchain technology is set to redefine traditional industries and revolutionize the way data is managed and secured.</p>', 
'http://localhost:3000/images/uploads/cover9.jpg'),

(10, 'The Future of Space Exploration', '2025-10-11', 'jamestaylor', 10, 
'<p>Space exploration has captivated humanity for decades, and recent technological advancements have reinvigorated our quest to understand the cosmos. With significant investments from both governmental agencies and private companies, the boundaries of what is possible in space research are expanding rapidly. The future of space exploration holds the promise of new discoveries and transformative breakthroughs.</p>
<p>The development of reusable rockets, advanced propulsion systems, and cutting-edge satellite technology has made space travel more accessible and cost-effective than ever before. These innovations are paving the way for sustained human presence in space, from establishing lunar bases to planning missions to Mars and beyond. The drive to explore the unknown continues to inspire scientists and engineers worldwide.</p>
<p>Moreover, space exploration is fueling scientific research in astronomy, astrophysics, and planetary science. Data gathered from space missions enhances our understanding of celestial bodies and informs the development of new technologies on Earth. International collaboration among space agencies and private enterprises is fostering a spirit of innovation that transcends national borders.</p>
<p>Despite formidable challenges such as long-duration travel, radiation exposure, and resource management, the relentless pursuit of knowledge propels our journey into space. The future of space exploration is a testament to human ingenuity and our enduring desire to push the boundaries of possibility.</p>', 
'http://localhost:3000/images/uploads/cover10.jpg');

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











