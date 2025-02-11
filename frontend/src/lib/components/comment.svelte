<script>
    import { onMount } from "svelte";
    import Comment from "$lib/components/comment.svelte";
    import { COMMENT_URL } from "$lib/js/api-urls.js";
    import { tick } from "svelte";
    import { createEventDispatcher} from "svelte";
    import Likes from '$lib/components/Likes.svelte';
    



    
 

    import { current_user } from "$lib/js/stores.js";




    export let comment;
    export let articleId;

    export let level = 0;  
    // export let userId;  // making an assumption that this is what i pass down

    // let likes = 0;



    let isReplying = false;
    let replyContent = "";
    let showReplies = true;
    let replies = [];  
    const dispatch = createEventDispatcher();



    // onMount(fetchReplies);

    async function fetchReplies() {
        try {
            const response = await fetch(`${COMMENT_URL}?article_id=${articleId}&parent_id=${comment.id}`);
            if (response.status === 404) {
            replies = [];
            console.log(`No replies found for comment ID: ${comment.id}`);
            return;
        }
            const data = await response.json();
            replies = [...data.data.comments || []]; 
            console.log(replies);
        } catch (error) {
            console.error("Failed to fetch replies:", error);
            replies = [];
        }
    }

    async function reply() {
        if (replyContent.trim()) {
            try {
                const response = await fetch(`${COMMENT_URL}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: 'include',
                    body: JSON.stringify({
                        article_id: articleId,
                        parent_comment_id: comment.id,
                        content: replyContent,
                        user_id: `${current_user.id}`,  
                    }),
                });


                if (response.ok) {
                    replyContent = "";
                    isReplying = false;
                    fetchReplies();  
                }
            } catch (error) {
                console.error("Error adding comment:", error);
            }
        }
    }

    async function deleteComment(id) {
        console.log("dasdad",replies);
        try {
            const response = await fetch(`${COMMENT_URL}/${id}`, { method: "DELETE", credentials: 'include'});
            if (response.ok) {
                dispatch("delete", { id });
                await fetchReplies(); 
                await tick();  
                console.log("d12323",replies);
            }
        } catch (error) {
            console.error("Error deleting comment:", error);
        }
    }

    $: {
        if (comment.id && articleId) {
            replies = [];
            fetchReplies();
        }
    }

    // onMount(async () => {
    //     likes = await fetchLikes(comment.id);
    // });

    // function handleLike() {
    //     likeComment(comment.id, userId);
    //     likes += 1;
    // }

    // function handleUnlike() {
    //     unlikeComment(comment.id, userId);
    //     likes = Math.max(0, likes - 1);
    // }

</script>

<div class="comment" style="margin-left: {level * 30}px;">
    <div class="comment-header">
        <strong>{comment.username}</strong>
        <span class="time">({comment.created_at})</span>
    </div>
    <p>{comment.content}</p>

    <button on:click={() => isReplying = !isReplying}>Reply</button>
    <button on:click={() => deleteComment(comment.id)}>Delete</button>
    <button on:click={() => showReplies = !showReplies} disabled={!replies || replies.length === 0}>
        {showReplies ? "Hide Replies" : "Show Replies"}
    </button>

    <Likes type="comment" objectId={comment.id} />


    <!-- <div class="likes">
        <button on:click={handleLike}> Like ({likes})</button>
        <button on:click={handleUnlike}> Unlike</button>
    </div> -->

    {#if isReplying}
        <textarea bind:value={replyContent} placeholder="Write a reply..."></textarea>
        <button on:click={reply}>Submit Reply</button>
    {/if}

    {#if showReplies}
        {#if Array.isArray(replies) && replies.length > 0}
            {#each replies as reply(reply.id)}
                <Comment comment={reply} bind:articleId={articleId} />
            {/each}
        {/if}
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
    /* .likes {
        margin-top: 5px;
    }
    .likes button {
        margin-right: 5px;
        cursor: pointer;
    } */
    
</style>








