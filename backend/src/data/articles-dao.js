import { getDatabase } from "./database.js";

export async function getAllArticle({ search, searchType, author, timeRange, orderBy, limit, offset }) {
  const db = await getDatabase();
  
  // **Use LEFT JOIN to calculate the number of likes for each article and get the user avatar**
  let query = `
    SELECT articles.*, 
           users.avatarUrl,
           COUNT(likes.id) AS like_count
    FROM articles
    LEFT JOIN likes ON articles.id = likes.article_id
    LEFT JOIN users ON articles.user_id = users.id
    WHERE 1=1
  `;
  let params = [];

  // **Search criteria**
  if (search) {
    if (searchType === "username") {
      query += " AND user_name LIKE ?";
    } else {
      query += " AND article_title LIKE ?";
    }
    params.push(`%${search}%`);
  }

  // **Search by author**
  if (author) {
    query += " AND user_name = ?";
    params.push(author);
  }

  // **Time range filter**
  if (timeRange === "week") {
    query += " AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)";
  } else if (timeRange === "month") {
    query += " AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)";
  }

  // **Group by article to count the number of likes**
  query += " GROUP BY articles.id";

  // **Ordering**
  if (orderBy === "likes") {
    query += " ORDER BY like_count DESC"; // Order by the number of likes in descending order
  } else if (orderBy === "oldest") {
    query += " ORDER BY created_at ASC";
  } else if (orderBy === "az") {
    query += " ORDER BY article_title ASC";
  } else if (orderBy === "za") {
    query += " ORDER BY article_title DESC";
  } else {
    query += " ORDER BY created_at DESC"; // Default order by creation time in descending order
  }

  // **Pagination**
  query += " LIMIT ? OFFSET ?";
  params.push(parseInt(limit), parseInt(offset));

  console.log("SQL Query:", query);
  console.log("Params:", params);

  return db.all(query, params);
}


export async function getArticleWithArticleID(ArticleID) {
  const db = await getDatabase();
  const article = await db.get("SELECT * FROM articles WHERE id = ?", parseInt(ArticleID));
  return [article];
}

export async function getArticleFromAuthorID(AuthorID) {
  const db = await getDatabase();
  const article = await db.all("SELECT * FROM articles WHERE user_id = ?", parseInt(AuthorID));
  return article;
}

export async function getArticleByDate(dateMin, dateMax) {
  const db = await getDatabase();
  const article = await db.all("SELECT * FROM articles WHERE ",);
  return article;
}

export async function createArticle(Article) {
  try {
    const db = await getDatabase();
    const createArticleRusult = await db.run(
      "INSERT INTO articles(article_title, created_at, user_name, user_id, content, cover_url) VALUES(?, ?, ?, ?, ?, ?)",
      Article.article_title,
      new Date().toISOString(),
      Article.user_name,
      Article.user_id,
      Article.content,
      Article.cover_url
    );

    return { message: 'Article created successfully', changes: createArticleRusult.changes };

  } catch (error) {
    console.error('Error in createArticle:', error.message);
    throw error;
  }
}

export async function updateArticleWithNewData(updatedArticle) {
  const db = await getDatabase();
  const result = await db.run(
    `UPDATE articles 
     SET article_title = ?, content = ?, updated_at = CURRENT_TIMESTAMP 
     WHERE id = ?`,
    [updatedArticle.article_title, updatedArticle.content, updatedArticle.id]
  );
  return { message: 'Article updated successfully', changes: result.changes };
}

export async function deleteArticleByArticleId(articleId) {
  const db = await getDatabase();
  const result = await db.run(
    `DELETE FROM articles WHERE id = ?`,
    [articleId]
  );
  return { message: 'Article deleted successfully', changes: result.changes };
}


export async function getSubscribedArticles(userId) {
  const db = await getDatabase();

 
  const userQuery = `SELECT subscribed_id FROM users WHERE id = ?`;
  const user = await db.get(userQuery, userId);
  let subscribedIds = [];

  if (user && user.subscribed_id) {
    try {
      subscribedIds = JSON.parse(user.subscribed_id);
    } catch (err) {
     
      subscribedIds = [];
    }
  }

  if (subscribedIds.length === 0) {
    return [];
  }


  const placeholders = subscribedIds.map(() => '?').join(',');
  const articleQuery = `
    SELECT * FROM articles
    WHERE user_id IN (${placeholders})
    ORDER BY created_at DESC
  `;
 
  const articles = await db.all(articleQuery, ...subscribedIds);

  return articles;
}
