

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");


const app = express();
app.use(express.json());
app.use(cors());


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "password",
    database: "your_database",
});



// comment specific likes
app.get("/comments/:commentId/likes", (req, res) => {
    const { commentId } = req.params;
    db.query(
        "SELECT COUNT(*) AS likeCount FROM likes WHERE comment_id = ?",
        [commentId],
        (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ likes: result[0].likeCount });
        }
    );
});




// like a comment
app.post("/comments/:commentId/like", (req, res) => {
    const { commentId } = req.params;
    const { userId } = req.body;

    db.query(
        "INSERT IGNORE INTO likes (user_id, comment_id) VALUES (?, ?)",
        [userId, commentId],
        (err) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Comment liked!" });
        }
    );
});




// Unlike  comment
app.delete("/comments/:commentId/unlike", (req, res) => {
    const { commentId } = req.params;
    const { userId } = req.body;

    db.query(
        "DELETE FROM likes WHERE user_id = ? AND comment_id = ?",
        [userId, commentId],
        (err) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Comment unliked!" });
        }
    );
});

app.listen(3000, () => {
    console.log("Server running on port 5000");
});