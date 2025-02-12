import { getCommentsByArticleID, createCommentsWithArticleID, deleteCommentsByID, getCommentByID } from "../../../data/comments-dao.js";

// **Get all comments within an article**
export const getAllCommentsWithinArticle = async (req, res) => {
    const articleID = req.params.article_id || req.query.article_id;
    let parentID = req.query.parent_id;

    if (parentID === "null" || parentID === undefined) {
        parentID = null;
    }

    if (!articleID || isNaN(articleID)) {
        return res.status(400).json({ message: "Invalid or missing article_id!" });
    }

    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;
    console.log("Fetching comments with articleID:", articleID, "parentID:", parentID);
    console.log("Limit:", limit, "Offset:", offset);

    try {
        // **Fetch comments for the given article ID with pagination and parent ID filter**
        const comments = await getCommentsByArticleID(articleID, limit, offset, parentID);

        if (!comments.comments || comments.comments.length === 0) {
            const commentsArray = Array.isArray(comments) ? comments : [];
            return res.status(200).json({
                success: true,
                data: { ...comments, comments: commentsArray },
                meta: {
                    totalComments: comments.comments.length,
                    limit,
                    offset,
                },
            });
        }

        return res.status(200).json({
            success: true,
            data: comments,
            meta: {
                totalComments: comments.comments.length,
                limit,
                offset,
            },
        });
    } catch (error) {
        console.error("Error fetching comments:", error);
        return res.status(500).json({ message: `error: ${error.message}` });
    }
};

// **Add a new comment to an article**
export const addNewComment = async (req, res) => {
    try {
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "User not logged in. Please log in to add a comment." });
        }

        if (!req.body) {
            return res.status(404).json({ message: "Request body is missing." });
        }

        const { article_id, parent_comment_id, content } = req.body;

        if (!article_id || (typeof article_id !== "string" && typeof article_id !== "number") || !content || typeof content !== "string") {
            return res.status(400).json({ message: "Missing or invalid required fields: 'article_id' and 'content' must be non-empty strings." });
        }

        const parentIdToUse = parent_comment_id ? parent_comment_id : null;
        const userId = req.user.id;

        // **Create a new comment with the provided article ID, parent ID, user ID, and content**
        const result = await createCommentsWithArticleID(article_id, parentIdToUse, userId, content);

        if (!result || !result.commentID) {
            return res.status(500).json({ message: "Failed to add comment. Please try again later." });
        }

        return res.status(201).json({
            success: true,
            message: "Comment added successfully.",
            commentID: result.commentID,
        });

    } catch (error) {
        console.error("Error adding comment:", error);
        return res.status(500).json({ message: `Error adding comment: ${error.message}` });
    }
};

// **Delete a comment**
export const deleteComment = async (req, res) => {
    try {
        const { id: commentID } = req.params;

        if (!commentID) {
            return res.status(400).json({ message: "Missing required parameter: commentID." });
        }

        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized. Please log in first." });
        }

        // **Fetch the comment to ensure it exists and belongs to the user**
        const comment = await getCommentByID(commentID);
        if (!comment) {
            return res.status(404).json({ message: "Comment not found." });
        }

        if (req.user.id !== comment.user_id) {
            return res.status(403).json({ message: "Permission denied. You can only delete your own comments." });
        }

        // **Delete the comment by its ID**
        const result = await deleteCommentsByID(commentID);

        if (!result || result.deletedCount === 0) {
            return res.status(500).json({ message: "Failed to delete comment. Please try again later." });
        }

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully.",
            deletedCount: result.deletedCount,
        });
    } catch (error) {
        console.error("Error deleting comment:", error);
        return res.status(500).json({ message: `Error deleting comment: ${error.message}` });
    }
};
