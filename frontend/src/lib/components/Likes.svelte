<script>
  import { onMount } from 'svelte';
  import { LIKE_URL } from "$lib/js/api-urls.js";

  // Props: type (either "article" or "comment"), object ID, and initial like count
  export let type;
  export let objectId;
  export let initialLikes = 0;

  // Local state variables
  let likes = initialLikes;
  let error = '';
  let loading = false;
  let hasLiked = false;

  // Fetch like count and user's like status when objectId changes
  $: if (objectId) {
    likes = 0;       
    hasLiked = false;
    fetchLikes();
    checkIfLiked();
  }

  // Fetch total like count for the given object (article or comment)
  async function fetchLikes() {
    try {
      let res;
      if (type === 'article') {
        res = await fetch(`${LIKE_URL}/article/${objectId}/count`);
      } else if (type === 'comment') {
        res = await fetch(`${LIKE_URL}/comment/${objectId}/count`);
      }
      const data = await res.json();
      if (data.success) {
        likes = data.likes;
      } else {
        error = data.message || 'Failed to fetch likes';
      }
    } catch (e) {
      error = 'Failed to fetch likes';
    }
  }

  // Check if the current user has already liked this object
  async function checkIfLiked() {
    try {
      let res;
      if (type === 'article') {
        res = await fetch(`${LIKE_URL}/article/${objectId}/status`, {
          credentials: 'include'
        });
      } else if (type === 'comment') {
        res = await fetch(`${LIKE_URL}/comment/${objectId}/status`, {
          credentials: 'include'
        });
      }
      const data = await res.json();
      if (res.ok && typeof data.hasLiked !== 'undefined') {
        hasLiked = data.hasLiked;
      }
    } catch (e) {
      console.error(e);
      error = 'Failed to fetch like status';
    }
  }

  // Handle like action
  async function handleLike() {
    if (hasLiked) return;
    try {
      loading = true;
      let res;
      if (type === 'article') {
        res = await fetch(`${LIKE_URL}/article/like`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ article_id: objectId })
        });
      } else if (type === 'comment') {
        res = await fetch(`${LIKE_URL}/comment/like`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ comment_id: objectId })
        });
      }
      const data = await res.json();
      if (res.ok && data.success) {
        likes += 1;
        hasLiked = true;
      } else {
        error = data.message || 'Failed to like';
      }
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
    }
  }

  // Handle unlike action
  async function handleUnlike() {
    if (!hasLiked) return;
    try {
      loading = true;
      let res;
      if (type === 'article') {
        res = await fetch(`${LIKE_URL}/article/unlike`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ article_id: objectId })
        });
      } else if (type === 'comment') {
        res = await fetch(`${LIKE_URL}/comment/unlike`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ comment_id: objectId })
        });
      }
      const data = await res.json();
      if (res.ok && data.success) {
        likes = Math.max(0, likes - 1);
        hasLiked = false;
      } else {
        error = data.message || 'Failed to unlike';
      }
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
    }
  }
</script>

<div class="likes-component">
  <p>Likes: {likes}</p>
  <button class="like-button" on:click={hasLiked ? handleUnlike : handleLike} disabled={loading}>
    {#if hasLiked}
      <span class="heart liked">♥</span>
    {:else}
      <span class="heart">♡</span>
    {/if}
  </button>
  {#if error}
    <p class="error">{error}</p>
  {/if}
</div>
  
<style>
  .likes-component {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  p {
    margin: 0;
    font-size: 1rem;
  }

  .like-button {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    /* Keep size consistent with surrounding text */
    font-size: 1.5rem;
  }

  .like-button:disabled {
    cursor: not-allowed;
  }

  /* Default empty heart */
  .heart {
    font-size: 1.5rem;
    color: #aaa;
    transition: color 0.2s ease;
  }

  /* Filled heart when liked */
  .heart.liked {
    color: red;
  }

  .error {
    color: red;
    font-size: 0.9rem;
    margin-top: 5px;
  }
</style>
