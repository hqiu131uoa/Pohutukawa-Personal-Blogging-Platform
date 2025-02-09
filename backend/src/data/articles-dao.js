import { getDatabase} from "./database.js";

export async function getArticleWithArticleTitle(article_title){
    const db = await getDatabase();
    if(article_title){
    const articles = await db.all("SELECT * FROM articles WHERE article_title = ?", article_title);
    return articles;
    }else{
    const  articles = await db.all("SELECT * FROM articles LIMIT 10");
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

// export async function getArticleByDate(dateMin,dateMax) {
//     const db = await getDatabase();
//     const article = await db.all("SELECT * FROM articles WHERE ",,);
//     return article;
// }


export async function createArticle(Article){
    const db = await getDatabase();
    const createArticleRusult = await db.run(
        "INSERT INTO Articles(article_title, date, user_name, user_id, content) VALUES(?, ?, ?, ?, ?)",
            Article.article_title, 
            Article.date,
            Article.user_name,
            Article.user_id,
            Article.content,
          );

    return createArticleRusult;

}

export async function updateArticleWithNewData(Article){

}

export async function deleteArticleByAuthor(Article){

}

