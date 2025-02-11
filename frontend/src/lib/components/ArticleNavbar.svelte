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
    <div class="article-list">
      {#each articles as article (article.id)}
        {#if article}
          <button class="article-item" on:click={() => onArticleSelected(article)}>
            
            <!-- 标题：占据整行 -->
            <h3 class="article-title">{article.article_title}</h3>
            
            <!-- 左侧：文章信息 -->
            <div class="article-content">
              <p class="article-meta">
                <img class="author-avatar" src={article.avatarUrl || "/default-avatar.png"} alt="Avatar" />
                <span class="author-name">{article.user_name}</span> · 
                <span class="article-date">{article.created_at}</span>
              </p>
              <p class="article-snippet">{article.content.replace(/<[^>]*>/g, "").slice(0, 80)}...</p>
            </div>

            <!-- 右侧：文章封面 -->
            {#if article.cover_url}
              <img class="article-cover" src={article.cover_url} alt="Cover" />
            {/if}

          </button>
        {/if}
      {/each}
    </div>
  {:else}
    <p>No article matches.</p>
  {/if}
</div>

<!-- 🔥 样式优化 -->
<style>
  /* 文章列表项 - 使用 Grid */
.article-item {
    display: grid;
    grid-template-columns: 1fr auto; /* 左侧内容占满，右侧图片大小自适应 */
    grid-template-rows: auto auto; /* 第一行是标题，第二行是内容 */
    gap: 10px; /* 控制间距 */
    padding: 15px;
    border: none;
    background: none;
    text-align: left;
    cursor: pointer;
    width: 100%;
    transition: background 0.2s ease-in-out;
}

.article-item:hover {
    background: #f9f9f9;
}

.article-item:focus {
    outline: 2px solid #007bff;
}

/* ✅ 让标题占据整行 */
.article-title {
    grid-column: span 2; /* ✅ 让标题扩展两列 */
    font-size: 18px;
    font-weight: bold;
    color: black;
    margin-bottom: 5px;
}

/* ✅ 文章信息区域 */
.article-content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

/* ✅ 文章封面，右对齐 */
.article-cover {
    width: 80px;
    height: 60px;
    object-fit: cover;
    border-radius: 8px;
    justify-self: end; /* ✅ 让封面图靠右 */
}

/* ✅ 文章作者、日期 */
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

</style>