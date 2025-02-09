import {getArticleWithArticleID, getArticleWithArticleTitle, getArticleFromAuthorID,getArticleByDate} from "../../../data/articles-dao.js";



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
    
}


export const updateArticle = async(req,res)=>{
    
}


export const deleteArticle = async(req,res)=>{
    
}

