<!-- recursion may be good for this -->


<script>

    import { onMount } from "svelte";
    import { comments } from "../stores/commentsStore";
  
    
    export let comment;
    export let articleId;
    export let level = 0;  // using level to indicate nesting level

    let isReplying = false;
    let replyContent = "";
    let showReplies = true; // Toggling for visibility of relies

    function reply() {
        if (replyContent.trim()) {
            comments.addComment( articleId, comment.id, replyContent );
            replyContent = "";
            isReplying = false;
        }
    }

    function deleteComment(id) {
        comments.deleteComment(id);
    }

</script>


<div class = "comment" style = "margin-left: {level * 30}px;">
    <div class = "comment-header">
        <strong>{ comment.username }</strong>
        <span class = "time">({ comment.date } at { comment.time })</span>
    </div>
    <p>{comment.content}</p>

    <button on:click={() => isReplying = !isReplying}>Reply</button>
    <button on:click={() => deleteComment(comment.id)}>Delete</button>
    <button on:click={() => showReplies = !showReplies}>
        {showReplies ? "Hide Replies" : "Show Replies"}
    </button>

    {#if isReplying}
        <textarea bind:value={replyContent} placeholder="Write a reply..."></textarea>
        <button on:click={reply}>Submit Reply</button>
    {/if}

    {#if showReplies}
        {#each comments.getReplies(comment.id) as reply}
            <Comment comment ={reply} articleId={articleId} level={level + 1} />
        {/each}
    {/if}
</div>

<style>
    .comment {
        border-left: 2px solid #ccc;
        padding-left: 15px;
        margin-top: 15px;
    }
    .comment-header {
        font-size: 1em;
        color: #666;
    }
    .time {
        font-style: italic;
    }
</style>








