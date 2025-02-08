<script>
    import { onMount } from "svelte";
    import Comment from "$lib/components/comment.svelte";
    import { COMMENT_URL } from "$lib/js/api-urls.js";


    export let articleId;
    export let parentId;
    console.log("Received articleId:", articleId);
    let newComment = "";
    let showComments = true;

    let comments = [];
    let currentPage = 1;
    let limit = 10;
    let totalComments = 0;
    let isLoading = false;

  

    async function fetchComments(page) {
        if (isLoading) return; 
        isLoading = true;

        const offset = (page - 1) * limit;
        try {
            const response = await fetch(`${COMMENT_URL}?article_id=${articleId}&limit=${limit}&offset=${offset}&parent_id=${parentId}`);
            const result = await response.json();
            console.log(result.data);

            if (result.success) {
                comments = result.data.comments; 
                totalComments = result.meta.totalComments;
                currentPage = page;
            }
        } catch (error) {
            console.error("Error fetching comments:", error);
        }

        isLoading = false;
    }


    async function addComment() {
        if (!newComment.trim()) return; 

        try {
            const response = await fetch("/api/comments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    article_id: articleId,
                    content: newComment,
                    user_id: 1, // 🚀 这里应该使用实际的用户ID
                }),
            });

            if (response.ok) {
                newComment = "";
                fetchComments(currentPage); 
            }
        } catch (error) {
            console.error("Error adding comment:", error);
        }
    }

    onMount(() => {
        fetchComments(currentPage);
    });
    
    // when id changes it should fetch the latest comments
    $: {
    if (articleId) {
        fetchComments();
    }
}


 
</script>

<div>
    <button on:click={() => showComments = !showComments}>
        {showComments ? "Hide Comments" : "Show Comments"}
    </button>

    {#if showComments}
        <div>
            <textarea bind:value={newComment} placeholder="Add a comment..."></textarea>
            <button on:click={addComment}>Post Comment</button>
        </div>

        {#each comments as comment}
            <Comment comment={comment} bind:articleId={articleId} />
        {/each}
    {/if}
</div>