import {getCommentsByArticleID} from "../../../data/comments-dao.js";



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
        const comments = await getCommentsByArticleID(articleID, limit, offset,parentID);

        if (!comments.comments || comments.comments.length === 0) {
            return res.status(404).json({ message: "No comments found for this article!" });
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
        return res.status(500).json({ message: `error:${error.message}` });
    }
};

