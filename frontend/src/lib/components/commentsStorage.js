import { writable } from "svelte/store";

function createCommentsStore() {
    const { subscribe, update } = writable([
        { id: 1, articleId: 1, parentId: null, content: "First comment!", username: "John", date: "2025-02-04", time: "10:00" },
        { id: 2, articleId: 1, parentId: 1, content: "Replying to first comment.", username: "Jane", date: "2025-02-04", time: "10:05" },
        { id: 3, articleId: 1, parentId: 2, content: "Replying again!", username: "Bob", date: "2025-02-04", time: "10:10" }
    ]);

    return {
        subscribe,
        addComment: (articleId, parentId, content) => {
            update(comments => {
                const newComment = {
                    id: Math.max(0, ...comments.map(c => c.id)) + 1,
                    articleId,
                    parentId,
                    content,
                    username: "Current User",
                    date: new Date().toISOString().split("T")[0],
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                };
                return [...comments, newComment];
            });
        },
        deleteComment: (id) => {
            update(comments => comments.filter(c => c.id !== id));
        },
        getArticleComments: (articleId) => {
            let filteredComments;
            subscribe(comments => {
                filteredComments = comments.filter(c => c.articleId === articleId && c.parentId === null);
            })();
            return filteredComments;
        },
        getReplies: (parentId) => {
            let replies;
            subscribe(comments => {
                replies = comments.filter(c => c.parentId === parentId);
            })();
            return replies;
        }
    };
}

export const comments = createCommentsStore();