import {getArticleWithArticleID, getArticleWithArticleTitle} from "../../../data/articles-dao.js";


export const getArticle = async(req,res)=>{
    if(!req.query.title){
        return res.json({message:"you have not put the title for serach"});
    }
    
    return res.json(await getArticleWithArticleTitle(req.query.title));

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

