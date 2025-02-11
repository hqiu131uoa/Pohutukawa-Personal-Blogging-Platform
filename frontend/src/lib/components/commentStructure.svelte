<script>
    import { onMount } from "svelte";
    import Comment from "$lib/components/comment.svelte";
    import { COMMENT_URL } from "$lib/js/api-urls.js";
    import { current_user,isLogged } from "$lib/js/stores.js";
    import { invalidateAll } from "$app/navigation";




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
            const response = await fetch(`${COMMENT_URL}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    article_id: articleId,
                    content: newComment,
                    // user_id: $current_user, 
                    parent_comment_id: parentId
                }),
            });

           

            if (response.ok) {
                newComment = "";
                fetchComments(currentPage); 
                invalidateAll();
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

    function handleDelete(event) {
    const deletedId = event.detail.id;
    comments = comments.filter(comment => comment.id !== deletedId);}


 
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

        {#each comments as comment (comment.id)}
            <Comment comment={comment} bind:articleId={articleId} on:delete={handleDelete} />
        {/each}
    {/if}
</div>