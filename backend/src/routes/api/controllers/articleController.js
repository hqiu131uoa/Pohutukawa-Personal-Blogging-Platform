import {getArticleWithArticleID, getAllArticle, getArticleFromAuthorID,getArticleByDate,createArticle,updateArticleWithNewData,deleteArticleByArticleId} from "../../../data/articles-dao.js";




export const getArticle = async (req, res) => {
  const {
    search = "",
    searchType = "title",
    author = "",
    timeRange = "",
    orderBy = "newest", // 后端以 orderBy 接收排序参数
    page = 1,
    limit = 10
  } = req.query;
  const offset = (page - 1) * limit;

  try {
    const articles = await getAllArticle({
      search,
      searchType,
      author,
      timeRange,
      orderBy,
      limit,
      offset,
    });
    // 确保 articles 为数组（如果为 null，则置为 []）
    res.json({ articles: articles || [], page, limit });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};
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


export const updateArticle = async (req, res) => {
    const user = req.user;
    const articleId = parseInt(req.params.id);
  
    if (!user) {
      return res.status(401).json({ message: "User not authenticated." });
    }
  
    // 查询文章详情，确保文章存在且归属正确
    const article = await getArticleWithArticleID(articleId);
    if (!article) {
      return res.status(404).json({ message: "Article not found." });
    }
    console.log("to see the package from the frontend:",req.body);
    console.log("to see the userID from the frontend:",user.id);
    console.log("to see the AUTHORID from the frontend:",article.user_id);
    if (article[0].user_id !== user.id) {

      return res.status(403).json({ message: "Forbidden! You can only update your own articles." });
    }
  
    // 检查必要字段
    if (!req.body.article_title || !req.body.content) {
      return res.status(400).json({ message: "Missing required fields: article_title and content." });
    }
  
    // 组装更新数据（可根据需要增加其它字段）
    const updatedData = {
      id: articleId,
      article_title: req.body.article_title,
      content: req.body.content
    };
  
    try {
      console.log("BeforeUpdatedData print:",updatedData);
      const updateResult = await updateArticleWithNewData(updatedData);
      console.log("updatedData print:",updateResult);
      return res.json(updateResult);
    } catch (error) {
      console.error("Error updating article:", error);
      return res.status(500).json({ message: error.message });
    }
  };
  

  export const deleteArticle = async (req, res) => {
    const user = req.user;
    const articleId = parseInt(req.params.id);
  
    if (!user) {
      return res.status(401).json({ message: "User not authenticated." });
    }
  
    const article = await getArticleWithArticleID(articleId);
    if (!article) {
      return res.status(404).json({ message: "Article not found." });
    }
    console.log("articleidis",article[0].user_id);
    console.log("useridis",user.id);
    if (article[0].user_id !== user.id) {
      return res.status(403).json({ message: "Forbidden! You can only delete your own articles." });
    }
  
    try {
      const deleteResult = await deleteArticleByArticleId(articleId);
      return res.json(deleteResult);
    } catch (error) {
      console.error("Error deleting article:", error);
      return res.status(500).json({ message: error.message });
    }
  };
