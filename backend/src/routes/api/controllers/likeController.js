import {
  createArticleLike,
  createCommentLike,
  removeArticleLike,
  removeCommentLike,
  countLikesForArticle,
  countLikesForComment,
  checkIfArticleLiked,
  checkIfCommentLiked
} from "../../../data/likes-dao.js";

// **Like an article**
export const likeArticle = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User not logged in. Please log in to like an article." });
    }
    const { article_id } = req.body;
    if (!article_id) {
      return res.status(400).json({ message: "Article id is required." });
    }
    const userId = req.user.id;
    // **Create a new like for the article**
    const likeID = await createArticleLike(userId, article_id);
    return res.status(201).json({ success: true, message: "Article liked successfully.", likeID });
  } catch (error) {
    console.error("Error liking article:", error);
    return res.status(500).json({ message: `Error liking article: ${error.message}` });
  }
};

// **Unlike an article**
export const unlikeArticle = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User not logged in. Please log in to unlike an article." });
    }
    const { article_id } = req.body;
    if (!article_id) {
      return res.status(400).json({ message: "Article id is required." });
    }
    const userId = req.user.id;
    // **Remove the like from the article**
    const changes = await removeArticleLike(userId, article_id);
    if (changes === 0) {
      return res.status(404).json({ message: "Like not found." });
    }
    return res.status(200).json({ success: true, message: "Article unliked successfully." });
  } catch (error) {
    console.error("Error unliking article:", error);
    return res.status(500).json({ message: `Error unliking article: ${error.message}` });
  }
};

// **Like a comment**
export const likeComment = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User not logged in. Please log in to like a comment." });
    }
    const { comment_id } = req.body;
    if (!comment_id) {
      return res.status(400).json({ message: "Comment id is required." });
    }
    const userId = req.user.id;
    // **Create a new like for the comment**
    const likeID = await createCommentLike(userId, comment_id);
    return res.status(201).json({ success: true, message: "Comment liked successfully.", likeID });
  } catch (error) {
    console.error("Error liking comment:", error);
    return res.status(500).json({ message: `Error liking comment: ${error.message}` });
  }
};

// **Unlike a comment**
export const unlikeComment = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User not logged in. Please log in to unlike a comment." });
    }
    const { comment_id } = req.body;
    if (!comment_id) {
      return res.status(400).json({ message: "Comment id is required." });
    }
    const userId = req.user.id;
    // **Remove the like from the comment**
    const changes = await removeCommentLike(userId, comment_id);
    if (changes === 0) {
      return res.status(404).json({ message: "Like not found." });
    }
    return res.status(200).json({ success: true, message: "Comment unliked successfully." });
  } catch (error) {
    console.error("Error unliking comment:", error);
    return res.status(500).json({ message: `Error unliking comment: ${error.message}` });
  }
};

// **Get the number of likes for an article**
export const getArticleLikesCount = async (req, res) => {
  try {
    const { article_id } = req.params;
    if (!article_id) {
      return res.status(400).json({ message: "Article id is required." });
    }
    const result = await countLikesForArticle(article_id);
    return res.status(200).json({ success: true, likes: result.total });
  } catch (error) {
    console.error("Error fetching article likes count:", error);
    return res.status(500).json({ message: `Error fetching article likes count: ${error.message}` });
  }
};

// **Get the number of likes for a comment**
export const getCommentLikesCount = async (req, res) => {
  try {
    const { comment_id } = req.params;
    if (!comment_id) {
      return res.status(400).json({ message: "Comment id is required." });
    }
    const result = await countLikesForComment(comment_id);
    return res.status(200).json({ success: true, likes: result.total });
  } catch (error) {
    console.error("Error fetching comment likes count:", error);
    return res.status(500).json({ message: `Error fetching comment likes count: ${error.message}` });
  }
};

// **Check if an article is liked by the user**
export const getArticleLikeStatus = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'User not authenticated.' });
    }
    const { article_id } = req.params;
    if (!article_id) {
      return res.status(400).json({ message: 'Article id is required.' });
    }
    const hasLiked = await checkIfArticleLiked(req.user.id, article_id);
    return res.status(200).json({ hasLiked });
  } catch (error) {
    console.error('Error checking article like status:', error);
    return res.status(500).json({ message: error.message });
  }
};

// **Check if a comment is liked by the user**
export const getCommentLikeStatus = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'User not authenticated.' });
    }
    const { comment_id } = req.params;
    if (!comment_id) {
      return res.status(400).json({ message: 'Comment id is required.' });
    }
    const hasLiked = await checkIfCommentLiked(req.user.id, comment_id);
    return res.status(200).json({ hasLiked });
  } catch (error) {
    console.error('Error checking comment like status:', error);
    return res.status(500).json({ message: error.message });
  }
};
