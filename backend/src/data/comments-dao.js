import { getDatabase } from "./database.js";

export async function getCommentsByArticleID(ArticleID, limit, offset, parentID) {
    const db = await getDatabase();
    const query =
            `SELECT c.*, u.username
            FROM comments AS c, users AS u
            WHERE c.user_id = u.id
            AND c.article_id = ?
            ${parentID === null ? "AND c.parent_comment_id IS NULL" : "AND c.parent_comment_id = ?"}
            ORDER BY c.created_at ASC
            LIMIT ? OFFSET ?;`;

    // **Set parameters for the query. If parentID is null, it is not needed in the params array.**
    const params = parentID === null
            ? [ArticleID, limit, offset] // If parentID is null, it is not needed in the params array.
            : [ArticleID, parentID, limit, offset]

    // **Execute the query to retrieve comments based on the provided parameters**
    const comments = await db.all(query, params);
    console.log("SQL Query:", query);
    // console.log("Parameters:", params);

    // **Get the total number of comments for the given ArticleID**
    const totalNum = await countCommentsNumByArticleID(ArticleID);

    return { comments, total: totalNum.total };
}

export async function countCommentsNumByArticleID(ArticleID) {
    const db = await getDatabase();
    const countQuery = `
            SELECT COUNT(*) AS total
            FROM comments
            WHERE article_id = ?;
    `;

    // **Execute the query to count the number of comments for the given ArticleID**
    const total = await db.get(countQuery, ArticleID);
    return total;
}

export async function createCommentsWithArticleID(ArticleID, parentID, userID, content) {
    const db = await getDatabase();

    const query = `
        INSERT INTO comments (article_id, parent_comment_id, user_id, content, created_at)
        VALUES (?, ?, ?, ?, datetime('now'));
    `;

    try {
        // **Insert a new comment into the database**
        const result = await db.run(query, [ArticleID, parentID, userID, content]);
        console.log("Comment created with ID:", result.lastID);
        return { success: true, commentID: result.lastID };
    } catch (error) {
        console.error("Error creating comment:", error.message);
        throw error;
    }
}

export async function getCommentByID(commentID) {
    const db = await getDatabase();
    // **Retrieve a specific comment by its ID**
    const result = await db.get("SELECT * FROM comments WHERE id = ?", commentID);
    return result;
}

export async function deleteCommentsByID(commentID) {
    const db = await getDatabase();

    const query = `
        DELETE FROM comments
        WHERE id = ?
        OR parent_comment_id = ?;
    `;

    try {
        // **Delete a comment and its child comments by ID**
        const result = await db.run(query, [commentID, commentID]);
        console.log("Deleted comments count:", result.changes);
        return { success: true, deletedCount: result.changes };
    } catch (error) {
        console.error("Error deleting comment:", error.message);
        throw error;
    }
}
