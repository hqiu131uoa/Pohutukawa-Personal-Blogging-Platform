<script>
    import { onMount } from "svelte";
    import { comments } from "../stores/commentsStore";
    import Comment from "./comment.svelte";

    export let articleId;
    let newComment = "";
    let showComments = true;

    function addComment() {
        if (newComment.trim()) {
            comments.addComment(articleId, null, newComment);
            newComment = "";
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

        {#each comments.getArticleComments(articleId) as comment}
            <Comment comment={comment} articleId={articleId} />
        {/each}
    {/if}
</div>