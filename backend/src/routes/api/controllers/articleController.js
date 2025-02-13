
import {getArticleWithArticleID, getAllArticle, getArticleFromAuthorID,getArticleByDate,createArticle,updateArticleWithNewData,deleteArticleByArticleId,getSubscribedArticles} from "../../../data/articles-dao.js";




// **Get articles with various search and filter options**
export const getArticle = async (req, res) => {
  const {
    search = "",
    searchType = "title",
    author = "",
    timeRange = "",
    orderBy = "newest", // **Receive sorting parameter as orderBy**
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
    // **Ensure articles is an array (set to [] if null)**
    res.json({ articles: articles || [], page, limit });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};

// **Get articles by author ID or date range**
export const getArticleByQuery = async (req, res) => {
    if (req.query.authorId) {
        return res.json(await getArticleFromAuthorID(req.query.authorId));
    }

    if (req.query.dateMin && req.query.dateMAX) {
        return res.json(await getArticleByDate(req.query.dateMin, req.query.dateMAX));
    }
}

// **Get a specific article by its ID**
export const getArticleByID = async (req, res) => {
    if (!req.params.id) {
        return res.json({ message: "You have not put the title for search" });
    }
    return res.json(await getArticleWithArticleID(req.params.id));
}

// **Create a new article**
export const createNewArticle = async (req, res) => {
    console.log("Received file:", req.file || "No file uploaded in this article!"); 
    console.log("Received body:", req.body); 
    const SERVER_URL = "http://localhost:3000";
    const user_name = req.user.username;
    console.log("Username:", user_name);

    if (!req.body.article_title || !req.body.content || !req.body.user_id) {
        return res.status(400).json({ message: "Missing required fields" });
    }
    try {
        let cover_url;
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "User not logged in. Please log in to write an article." });
        }

        if (req.file) {
            cover_url = `${SERVER_URL}/images/uploads/${req.file.filename}`;
        } else {
            cover_url = req.body.cover_url || `${SERVER_URL}/images/uploads/icon-default.png`;
        }

        const articleData = {
            ...req.body, cover_url, user_name
        }

        console.log("Final cover_url:", cover_url); 
        const response = await createArticle(articleData);   
        return res.json({ message: `Congratulations, successfully created the article!` });

    } catch (error) {
        return res.status(500).json({ message: 'Create new article failed!' });
    }
}

// **Update an existing article**
export const updateArticle = async (req, res) => {
    const user = req.user;
    const articleId = parseInt(req.params.id);

    if (!user) {
      return res.status(401).json({ message: "User not authenticated." });
    }

    // **Fetch article details to ensure it exists and belongs to the user**
    const article = await getArticleWithArticleID(articleId);
    if (!article) {
      return res.status(404).json({ message: "Article not found." });
    }
    console.log("Package from the frontend:", req.body);
    console.log("User ID from the frontend:", user.id);
    console.log("AUTHOR ID from the frontend:", article.user_id);
    if (article[0].user_id !== user.id) {
      return res.status(403).json({ message: "Forbidden! You can only update your own articles." });
    }

    // **Check required fields**
    if (!req.body.article_title || !req.body.content) {
      return res.status(400).json({ message: "Missing required fields: article_title and content." });
    }

    // **Prepare updated data (add other fields if needed)**
    const updatedData = {
      id: articleId,
      article_title: req.body.article_title,
      content: req.body.content
    };

    try {
      console.log("Before updating data:", updatedData);
      const updateResult = await updateArticleWithNewData(updatedData);
      console.log("Updated data:", updateResult);
      return res.json(updateResult);
    } catch (error) {
      console.error("Error updating article:", error);
      return res.status(500).json({ message: error.message });
    }
};

// **Delete an article**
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


export const getSubscribedArticlesController = async(req, res)=> {
  
  const userId = req.user.id;
  console.log("dsadadsaad",userId);

  try {
    const articles = await getSubscribedArticles(userId);
    res.status(200).json({
      success: true,
      articles: articles
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
