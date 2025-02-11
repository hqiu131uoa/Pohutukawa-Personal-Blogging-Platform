<script>
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();
  export let articles = [];

  function onArticleSelected(article) {
    dispatch("ArticleSelected", article);
    console.log(article);
  }

  let isLoading = true;

  const fetchLatestArticles = async () => {
    try {
      const response = await fetch(`${ARTICLE_URL}?limit=5&orderBy=newest`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch latest articles.");
      }

      articles = data.articles;
    } catch (error) {
      console.error("Error fetching latest articles:", error);
      articles = [];
    } finally {
      isLoading = false;
    }
  };

  onMount(() => {
    fetchLatestArticles();
  });
</script>

<!-- 文章导航栏 -->
<div class="article-navbar">
  <h2>Latest Articles</h2>

  {#if isLoading}
    <p>Loading...</p>
  {:else if articles && articles.length > 0}
    <ul>
      {#each articles as article (article.id)}
        {#if article}
          <li class="article-item" on:click={() => onArticleSelected(article)}>
            <!-- 左侧：文章信息 -->
            <div class="article-content">
              <h3 class="article-title">{article.article_title}</h3>
              <p class="article-meta">
                <img class="author-avatar" src={article.author_avatar || "/default-avatar.png"} alt="Avatar" />
                <span class="author-name">{article.user_name}</span> · 
                <span class="article-date">{article.created_at}</span>
              </p>
              <p class="article-snippet">{article.content.slice(0, 80)}...</p>
            </div>

            <!-- 右侧：文章封面 -->
            {#if article.cover_url}
              <img class="article-cover" src={article.cover_url} alt="Cover" />
            {/if}
          </li>
        {/if}
      {/each}
    </ul>
  {:else}
    <p>No article matches.</p>
  {/if}
</div>

<!-- 🔥 样式优化 -->
<style>
  /* 容器样式 */
  .article-navbar {
    width: 100%;
    max-width: 400px;
    background: #fff;
    border-radius: 10px;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
    padding: 20px;
  }

  h2 {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 15px;
  }

  ul {
    padding-left: 0;
    list-style: none;
  }

  /* 文章列表项 */
  .article-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    padding: 15px 0;
    border-bottom: 1px solid #e5e5e5;
    cursor: pointer;
    transition: background 0.2s ease-in-out;
  }

  .article-item:hover {
    background: #f9f9f9;
  }

  /* 文章标题 */
  .article-title {
    font-size: 18px;
    font-weight: bold;
    color: black;
    margin: 0 0 5px 0;
  }

  /* 文章元信息（作者、日期） */
  .article-meta {
    display: flex;
    align-items: center;
    font-size: 14px;
    color: #666;
  }

  .author-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    margin-right: 8px;
  }

  .article-snippet {
    font-size: 14px;
    color: #777;
    margin-top: 5px;
  }

  /* 文章封面图片 */
  .article-cover {
    width: 80px;
    height: 60px;
    object-fit: cover;
    border-radius: 8px;
  }
</style>