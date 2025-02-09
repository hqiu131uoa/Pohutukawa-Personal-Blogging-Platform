import { writable } from "svelte/store";

export const comments = writable([]);

export async function fetchLikes(commentId) {
    const res = await fetch(`http://localhost:3000/comments/${commentId}/likes`);
    const data = await res.json();
    return data.likes;
}

export async function likeComment(commentId, userId) {
    await fetch(`http://localhost:3000/comments/${commentId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
    });

    // this part updates the UI
    comments.update((allComments) =>
        allComments.map((comment) =>
            comment.id === commentId ? { ...comment, likes: comment.likes + 1 } : comment
        )
    );
}

export async function unlikeComment(commentId, userId) {
    await fetch(`http://localhost:3000/comments/${commentId}/unlike`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
    });

    // this part updates the UI
    comments.update((allComments) =>
        allComments.map((comment) =>
            comment.id === commentId ? { ...comment, likes: Math.max(0, comment.likes - 1) } : comment
        )
    );
}