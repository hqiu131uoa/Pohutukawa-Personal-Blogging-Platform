<!-- <script>
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import {ARTICLE_URL} from "$lib/js/api-urls.js";

  
    let articles = [];
    let error = '';
    let loading = true;
  
    onMount(async () => {
      try {
        const res = await fetch(`${ARTICLE_URL}/subscribed-articles`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    cache: 'no-store' 
                    });
       
        const data = await res.json();
        console.log(data);
        if (data.success) {
          articles = data.articles;
        } else {
          error = data.message || 'fail to access the articles';
        }
      } catch (err) {
        error = err.message;
      } finally {
        loading = false;
      }
    });
  
    function goToArticle(articleId) {
      goto(`/articles/${articleId}`);
    }
  </script>
  
  <svelte:head>
    <title>My subscription</title>
  </svelte:head>
  
  {#if loading}
    <p>loading...</p>
  {:else if error}
    <p class="error">{error}</p>
  {:else}
    <h1>My subscription</h1>
    <div class="articles-grid">
      {#each articles as article}
        <div class="article-card" on:click={() => goToArticle(article.id)}>
          <div class="article-info">
            <h2>{article.article_title}</h2>
            <p>Published by {article.created_at}</p>
          </div>
          {#if article.cover_url}
            <div class="article-cover">
              <img src={article.cover_url} alt="Cover image" />
            </div>
          {/if}
        </div>
      {/each}
    </div>
  {/if}
  
  <style>
    .articles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    .article-card {
      display: flex;
      align-items: center;
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 8px;
      cursor: pointer;
      transition: box-shadow 0.2s;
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
   -->