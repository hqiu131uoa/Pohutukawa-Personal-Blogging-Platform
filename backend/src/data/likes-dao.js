// likesDao.js
import { getDatabase } from "./database.js";

// **Create a new article like (comment_id is null)**
export async function createArticleLike(user_id, article_id) {
  const db = await getDatabase();
  const query = `
    INSERT INTO likes (user_id, article_id, comment_id)
    VALUES (?, ?, NULL)
  `;
  try {
    const result = await db.run(query, [user_id, article_id]);
    return result.lastID; // Return the ID of the newly inserted record
  } catch (error) {
    throw error;
  }
}

// **Create a new comment like (article_id is null)**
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

// **Remove article like**
export async function removeArticleLike(user_id, article_id) {
  const db = await getDatabase();
  const query = `
    DELETE FROM likes
    WHERE user_id = ? AND article_id = ? AND comment_id IS NULL
  `;
  try {
    const result = await db.run(query, [user_id, article_id]);
    return result.changes; // Return the number of deleted rows
  } catch (error) {
    throw error;
  }
}

// **Remove comment like**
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

// **Count the number of likes for an article**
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

// **Count the number of likes for a comment**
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

// **Check if a comment is liked by the user**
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
    return !!row; // If a record is found, return true, otherwise return false
  } catch (error) {
    throw error;
  }
}

// **Check if an article is liked by the user**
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
    return !!row; // If a record is found, return true, otherwise return false
  } catch (error) {
    throw error;
  }
}
