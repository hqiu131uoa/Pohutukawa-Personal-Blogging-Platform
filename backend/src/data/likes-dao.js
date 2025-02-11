// likesDao.js
import { getDatabase} from "./database.js";

// 新增文章点赞（comment_id 为空）
export async function createArticleLike(user_id, article_id) {
  const db = await getDatabase();
  const query = `
    INSERT INTO likes (user_id, article_id, comment_id)
    VALUES (?, ?, NULL)
  `;
  try {
    const result = await db.run(query, [user_id, article_id]);
    return result.lastID; // 返回新插入的记录 ID
  } catch (error) {
    throw error;
  }
}

// 新增评论点赞（article_id 为空）
export async function createCommentLike(user_id, comment_id) {
  const db = await getDatabase();
  const query = `
    INSERT INTO likes (user_id, article_id, comment_id)
    VALUES (?, NULL, ?)
  `;
  try {
    const result = await db.run(query, [user_id, comment_id]);
    return result.lastID;
  } catch (error) {
    throw error;
  }
}

// 取消文章点赞
export async function removeArticleLike(user_id, article_id) {
  const db = await getDatabase();
  const query = `
    DELETE FROM likes
    WHERE user_id = ? AND article_id = ? AND comment_id IS NULL
  `;
  try {
    const result = await db.run(query, [user_id, article_id]);
    return result.changes; // 返回删除的行数
  } catch (error) {
    throw error;
  }
}

// 取消评论点赞
export async function removeCommentLike(user_id, comment_id) {
  const db = await getDatabase();
  const query = `
    DELETE FROM likes
    WHERE user_id = ? AND comment_id = ? AND article_id IS NULL
  `;
  try {
    const result = await db.run(query, [user_id, comment_id]);
    return result.changes;
  } catch (error) {
    throw error;
  }
}

// 统计文章点赞数
export async function countLikesForArticle(article_id) {
  const db = await getDatabase();
  const query = `
    SELECT COUNT(*) AS total
    FROM likes
    WHERE article_id = ?
  `;
  try {
    const result = await db.get(query, article_id);
    return result;
  } catch (error) {
    throw error;
  }
}

// 统计评论点赞数
export async function countLikesForComment(comment_id) {
  const db = await getDatabase();
  const query = `
    SELECT COUNT(*) AS total
    FROM likes
    WHERE comment_id = ?
  `;
  try {
    const result = await db.get(query, comment_id);
    return result;
  } catch (error) {
    throw error;
  }
}


export async function checkIfCommentLiked(userId, comment_id) {
    const db = await getDatabase();
    const query = `
      SELECT id
      FROM likes
      WHERE user_id = ? 
        AND comment_id = ?
        AND article_id IS NULL
      LIMIT 1;
    `;
    try {
      const row = await db.get(query, [userId, comment_id]);
      return !!row; // 如果查询到记录，则返回 true，否则返回 false
    } catch (error) {
      throw error;
    }
  }


  export async function checkIfArticleLiked(userId, article_id) {
    const db = await getDatabase();
    const query = `
      SELECT id
      FROM likes
      WHERE user_id = ? 
        AND article_id = ?
        AND comment_id IS NULL
      LIMIT 1;
    `;
    try {
      const row = await db.get(query, [userId, article_id]);
      return !!row; // 如果查询到记录，则返回 true，否则返回 false
    } catch (error) {
      throw error;
    }
  }