<script>
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { USER_URL } from "$lib/js/api-urls.js";
  import { current_user } from '$lib/js/stores.js'; 

  let userId;
  $: userId = $page.params.id;
  console.log("Dynamic parameter userId:", userId);
  console.log("current_user", $current_user);
  
  let targetUser = null; 
  let articles = [];
  let error = '';

  let isSubscribed = false;
  
  // Determine subscription status based on current_user and userId
  $: if ($current_user && userId) {
    try {
      let subs = JSON.parse($current_user.subscribed_id);
      isSubscribed = subs.includes(parseInt(userId));
    } catch (e) {
      console.error("Error parsing currentUser subscribed_id:", e);
      isSubscribed = false;
    }
  }
  
  // Fetch target user data
  async function fetchTargetUserData() {
    try {
      const res = await fetch(`${USER_URL}/${userId}`);
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      console.log("Fetched target user data:", data);
      targetUser = data;
      if (targetUser.articles) {
        try {
          articles = JSON.parse(targetUser.articles);
        } catch (err) {
          console.error("Error parsing articles:", err);
          articles = [];
        }
      }
    } catch (err) {
      error = err.message;
      console.error("Error fetching target user data:", error);
    }
  }
  
  $: if (userId) {
    fetchTargetUserData();
  }
  
  // Toggle subscription status
  async function toggleSubscription() {
    try {
      if (!isSubscribed) {
        const res = await fetch(`${USER_URL}/${$current_user.id}/subscribe`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: "include",
          body: JSON.stringify({ subscribedUserId: parseInt(userId) })
        });
        if (!res.ok) {
          throw new Error('Failed to subscribe');
        }
        let subs = JSON.parse($current_user.subscribed_id);
        if (!subs.includes(parseInt(userId))) {
          subs.push(parseInt(userId));
        }
        $current_user.subscribed_id = JSON.stringify(subs);
        isSubscribed = true;
      } else {
        const res = await fetch(`${USER_URL}/${$current_user.id}/unsubscribe`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: "include",
          body: JSON.stringify({ subscribedUserId: parseInt(userId) })
        });
        if (!res.ok) {
          throw new Error('Failed to unsubscribe');
        }
        let subs = JSON.parse($current_user.subscribed_id);
        subs = subs.filter(id => id !== parseInt(userId));
        $current_user.subscribed_id = JSON.stringify(subs);
        isSubscribed = false;
      }
    } catch (err) {
      console.error("Error toggling subscription:", err);
    }
  }
  
  // Navigate to article page
  function goToArticle(articleId) {
    goto(`/articles/${articleId}`);
  }
</script>

<svelte:head>
  <title>{targetUser ? `${targetUser.username}’s Articles` : 'User Details'}</title>
</svelte:head>

{#if error}
  <p class="error">{error}</p>
{:else if !targetUser}
  <p>loading...</p>
{:else}
  <div class="profile">
    <!-- User information block -->
    <div class="user-info">
      <div class="user-header">
        <img
          src={targetUser.avatarUrl || '/default-avatar.png'}
          alt="Avatar of {targetUser.username}"
          class="avatar"
        />
        <button class="subscribe-btn" on:click={toggleSubscription}>
          {#if isSubscribed}
            unsubscribe
          {:else}
            subscribe
          {/if}
        </button>
      </div>
      <p class="user-description">{targetUser.description}</p>
    </div>
    
    <!-- Articles section -->
    <div class="articles-section">
      <h1 class="articles-title">Articles of {targetUser.username}</h1>
      <div class="articles">
        {#each articles as article}
          <button type="button" class="article-card" on:click={() => goToArticle(article.id)}>
            <div class="article-info">
              <h2>{article.article_title}</h2>
              <p>Published by {article.created_at}</p>
            </div>
            {#if article.cover_url}
              <div class="article-cover">
                <img src={article.cover_url} alt="Cover image" />
              </div>
            {/if}
          </button>
        {/each}
      </div>
    </div>
  </div>
{/if}

<style>
  .profile {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 1rem;
  }
  
  /* User information block */
  .user-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start; /* Left-align all elements */
    gap: 0.5rem;
    padding: 1rem;
    border: 1px solid #ddd;
    border-radius: 8px;
  }
  
  .user-header {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
  }
  
  .subscribe-btn {
    padding: 0.3rem 0.6rem;
    font-size: 0.9rem;
    background-color: #0070f3;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  .subscribe-btn:hover {
    background-color: #005bb5;
  }
  
  .user-description {
    margin-top: 0.5rem;
    text-align: left;
  }
  
  /* Articles section */
  .articles-section {
    border-top: 1px solid #eee;
    padding-top: 1rem;
  }
  
  .articles-title {
    text-align: left;
    margin-bottom: 1rem;
  }
  
  .articles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1rem;
  }
  
  /* Article card styled as a button */
  .article-card {
    display: flex;
    align-items: center;
    padding: 1rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    cursor: pointer;
    transition: box-shadow 0.2s;
    background: none;
    border: none;
    text-align: left;
    width: 100%;
  }
  
  .article-card:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
  
  .article-info {
    flex: 1;
  }
  
  .article-info h2 {
    margin: 0;
    font-size: 1.2rem;
  }
  
  .article-info p {
    margin: 0.5rem 0 0 0;
    color: #555;
    font-size: 0.9rem;
  }
  
  .article-cover {
    width: 120px;
    height: 80px;
    margin-left: 1rem;
    overflow: hidden;
    border-radius: 4px;
  }
  
  .article-cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .error {
    color: red;
  }
</style>
