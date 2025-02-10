import { getDatabase} from "./database.js";




export async function getCommentsByArticleID(ArticleID,limit,offset,parentID){
    const db = await getDatabase();
    const query =
            `SELECT c.*, u.username
            FROM comments AS c, users AS u
            WHERE c.user_id = u.id
            AND c.article_id = ?
            ${parentID === null ? "AND c.parent_comment_id IS NULL" : "AND c.parent_comment_id = ?"}
            ORDER BY c.created_at ASC
            LIMIT ? OFFSET ?;`;

    const params = parentID === null
            ? [ArticleID, limit, offset] // 如果 parentID 为 null，不需要传递 parentID
            : [ArticleID, parentID, limit, offset]


    const comments = await db.all(query, params);
    console.log("SQL Query:", query);
    // console.log("Parameters:", params);

    const totalNum =await countCommentsNumByArticleID(ArticleID);

 
    return {comments,total:totalNum.total};

}

export async function countCommentsNumByArticleID(ArticleID){
    const db =await getDatabase();
    const countQuery = `
            SELECT COUNT(*) AS total
            FROM comments
            WHERE article_id = ?;
    `;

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
        const result = await db.run(query, [ArticleID, parentID, userID, content]);
        console.log("Comment created with ID:", result.lastID);
        return { success: true, commentID: result.lastID };
    } catch (error) {
        console.error("Error creating comment:", error.message);
        throw error;
    }
}

export async function getCommentByID(commentID){
    const db = await getDatabase(); 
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
        const result = await db.run(query, [commentID, commentID]);
        console.log("Deleted comments count:", result.changes);
        return { success: true, deletedCount: result.changes };
    } catch (error) {
        console.error("Error deleting comment:", error.message);
        throw error;
    }
}

