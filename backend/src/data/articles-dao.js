import { getDatabase} from "./database.js";

export async function getArticleWithArticleTitle(article_title){
    const db = await getDatabase();
    const article = await db.get("SELECT * FROM articles WHERE article_title = ?", article_title);
    return article;
}


export async function getArticleWithArticleID(id){
    const db = await getDatabase();
    const article = await db.get("SELECT * FROM articles WHERE id = ?", parseInt(id));
    return article;
}

