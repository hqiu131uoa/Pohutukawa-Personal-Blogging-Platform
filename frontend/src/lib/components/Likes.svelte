
<script>
    import { onMount } from 'svelte';
    import {LIKE_URL} from "$lib/js/api-urls.js";


    export let type;      // "article" 或 "comment"
    export let objectId;  // 文章或评论的 ID
    export let initialLikes = 0; // 可选：初始点赞数
  
    let likes = initialLikes;
    let error = '';
    let loading = false;
    let hasLiked = false;
  
  // 根据 type 获取点赞数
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

  
  onMount(() => {
    fetchLikes();
    checkIfLiked();
  });

  async function handleLike() {
    if (hasLiked) return; // 如果已经点赞，则直接返回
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
        hasLiked = true; // 成功点赞后设置标志
      } else {
        error = data.message || 'Failed to like';
      }
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
    }
  }

  async function handleUnlike() {
    if (!hasLiked) return; // 如果还没有点赞，则不能取消点赞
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
    <!-- 单个按钮，根据 hasLiked 状态切换点击事件 -->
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
      /* 保持与文字相近的尺寸 */
      font-size: 1.5rem;
    }
    .like-button:disabled {
      cursor: not-allowed;
    }
    /* 默认显示空心心形 */
    .heart {
      font-size: 1.5rem;
      color: #aaa;
      transition: color 0.2s ease;
    }
    /* 已点赞时显示红心 */
    .heart.liked {
      color: red;
    }
    .error {
      color: red;
      font-size: 0.9rem;
      margin-top: 5px;
    }
  </style>