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


export async function createArticle(Articles){
    const db = await getDatabase();
    const createArticleRusult = await db.run(
        "INSERT INTO Articles(article_title, date, user_name, user_id, content) VALUES(?, ?, ?, ?, ?, )",
            registerData.username, //should be modified by some way.
            registedUser.firstName,
            registedUser.lastName,
            registedUser.dob,
            registedUser.description,
            passwordHash
          );

}

