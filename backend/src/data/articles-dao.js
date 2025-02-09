import { getDatabase} from "./database.js";

export async function getArticleWithArticleTitle(article_title){
    const db = await getDatabase();
    if(article_title){
    const articles = await db.all("SELECT * FROM articles WHERE article_title = ?", article_title);
    return articles;
    }else{
    const  articles = await db.all("SELECT * FROM articles ORDER BY created_at DESC LIMIT 10");
    return articles;
    }
    
}


export async function getArticleWithArticleID(ArticleID){
    const db = await getDatabase();
    const article = await db.get("SELECT * FROM articles WHERE id = ?", parseInt(ArticleID));
    return [article];
}

export async function getArticleFromAuthorID(AuthorID){
    const db = await getDatabase();
    const article = await db.all("SELECT * FROM articles WHERE user_id = ?", parseInt(AuthorID));
    return article;
}

export async function getArticleByDate(dateMin,dateMax) {
    const db = await getDatabase();
    const article = await db.all("SELECT * FROM articles WHERE ",);
    return article;
}


export async function createArticle(Article){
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

    }catch (error) {
    console.error('Error in createArticle:', error.message);
    throw error;
}}

export async function updateArticleWithNewData(updatedArticle){
    const db = await getDatabase();

    const updateArticleRusult = await db.run(
        `UPDATE articles SET article_title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
            updatedArticle.article_title,
            updatedArticle.content,
            updatedArticle.id
          );

    return { message: 'Article updated successfully', changes: updateArticleRusult.changes };

}

export async function deleteArticleByArticleId(ArticleId){
    const db = await getDatabase();
    const result = await db.run(`DELETE FROM articles WHERE id = ?`, ArticleId);

    return { message: 'Article deleted successfully', changes: result.changes };

}

