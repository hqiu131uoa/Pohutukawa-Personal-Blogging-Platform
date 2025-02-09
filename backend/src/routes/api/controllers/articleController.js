import {getArticleWithArticleID, getArticleWithArticleTitle, getArticleFromAuthorID,getArticleByDate,createArticle} from "../../../data/articles-dao.js";



export const getArticle = async(req,res)=>{

    return res.json(await getArticleWithArticleTitle(req.query.title));

}

export const getArticleByQuery = async(req,res)=>{
    if(req.query.authorId){
        return res.json(await getArticleFromAuthorID(req.query.authorId));
    }

    if(req.query.dateMin && req.query.dateMAX){
        return res.json(await getArticleByDate(req.query.dateMin,req.query.dateMAX));
    }


}


export const getArticleByID = async(req,res)=>{
    if(!req.params.id){
        return res.json({message:"you have not put the title for serach"});
    }
    
    return res.json(await getArticleWithArticleID(req.params.id));

}

export const createNewArticle = async(req,res)=>{
    console.log("Received file:", req.file || "No file uploaded in yhis article!"); 
    console.log("Received body:", req.body); 
    const SERVER_URL = "http://localhost:3000";
    const user_name =req.user.username;
    console.log("username:",user_name);

    if (!req.body.article_title || !req.body.content || !req.body.user_id) {
        return res.status(400).json({ message: "Missing required fields" });
    }
    try{let cover_url;
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "User not logged in. Please log in to write an article." });
        }

        if (req.file) {
            cover_url = `${SERVER_URL}/images/uploads/${req.file.filename}`;
        } else {
            cover_url = req.body.cover_url || `${SERVER_URL}/images/uploads/icon-default.png`;
        }
        const  articleData = {
                  ...req.body,cover_url,user_name
                }

        console.log("Final cover_url:", cover_url); 
        const response = await createArticle(articleData);   
        return res.json({message: `Congragulations, successfully create the article!`})

    

    }catch (error) {
        return res.status(500).json({ message: 'Create new article failed!' });
    
}}


export const updateArticle = async(req,res)=>{
    
}


export const deleteArticle = async(req,res)=>{
    
}

