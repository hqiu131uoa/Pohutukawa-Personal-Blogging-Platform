<script>
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  export let articles = [];
  // expanded 为 true 时：未选中具体文章，显示较长简介（full 模式）
  // expanded 为 false 时：选中具体文章后，显示较短简介（detail 模式）
  export let expanded = false;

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

<div class="article-navbar">
  <h2>Latest Articles</h2>

  {#if isLoading}
    <p>Loading...</p>
  {:else if articles && articles.length > 0}
    <div class="article-list">
      {#each articles as article (article.id)}
        <!-- 根据 expanded 属性设置不同的 grid 布局：
             grid-full（expanded 为 true，图片跨 3 行，较长简介）
             grid-detail（expanded 为 false，图片跨 2 行，较短简介） -->
        <button 
          class="article-item {expanded ? 'grid-full' : 'grid-detail'}" 
          class:no-cover={!article.cover_url} 
          on:click={() => onArticleSelected(article)}
        >
          <!-- 第一行：文章标题 -->
          <h3 class="article-title">{article.article_title}</h3>
          
          <!-- 第二行：作者头像、用户名、点赞 -->
          <img
            class="author-avatar"
            src={article.avatarUrl || "/default-avatar.png"}
            alt="Avatar"
          />
          <span class="author-name">{article.user_name}</span>
          <span class="article-likes">{article.like_count}  <span class="heart liked">♥</span></span>
          
          <!-- 第三行：文章简介 -->
          <!-- ADJUSTMENT: 根据 expanded 属性显示不同的字符数
               当 expanded 为 true（未选中，full 模式）时显示 150 字，
               当 expanded 为 false（选中，detail 模式）时显示 80 字 -->
          <p class="article-snippet">
            {article.content.replace(/<[^>]*>/g, "").slice(0, expanded ? 150 : 50)}...
          </p>
          
          <!-- 图片区域：仅当存在封面图片时显示 -->
          {#if article.cover_url}
            <img class="article-cover" src={article.cover_url} alt="Cover" />
          {/if}
        </button>
      {/each}
    </div>
  {:else}
    <p>No article matches.</p>
  {/if}
</div>

<style>
  .article-navbar {
    padding: 1rem;
  }
  
  .article-navbar h2 {
    margin-bottom: 1rem;
    text-align: center;
  }
  
  .article-list {
    display: flex;
    flex-direction: column;
  }
  
  /* 固定高度，确保每个文章项在屏幕上占据相同面积 */
  .article-item {
    display: grid;
    gap: 5px;
    background: none;
    text-align: left;
    cursor: pointer;
    transition: background 0.2s ease-in-out;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    padding: 10px;
    height: 200px; /* 固定高度，可根据实际需求调整 */
  }
  
  .article-item:hover {
    background: #f9f9f9;
  }
  
  /* --- Full 模式（未选中文章） ---
       图片区域跨越 3 行，文章简介显示较长（expanded 为 true） */
  .article-item.grid-full {
    grid-template-areas:
      "title  title  title  image"
      "snippet snippet snippet image"
      "avatar username likes image";
    grid-template-columns: 3fr 3fr 3fr 6fr;
    grid-template-rows: 1fr 1fr 1fr;
  }
  
  /* --- Detail 模式（选中文章） ---
       图片区域仅出现在前两行，第三行无图片，文章简介较短（expanded 为 false） */
  .article-item.grid-detail {
    grid-template-areas:
      "title  title  title  title"
      "snippet snippet snippet image"
      "avatar username likes .";
    grid-template-columns: 3fr 3fr 3fr 4fr;
    grid-template-rows: 2fr 1fr 4fr;
  }
  
  /* 当文章没有封面图片时，移除 image 区域 */
  .article-item.no-cover.grid-full,
  .article-item.no-cover.grid-detail {
    grid-template-areas:
      "title  title  title  ."
      
      "snippet snippet snippet ."
      "avatar username likes .";
    grid-template-columns: 3fr 3fr 3fr 4fr;
  }
  
  /* 各区域样式 */
  .article-title {
    grid-area: title;
    font-size: 18px;
    font-weight: bold;
    margin: 0;
    align-self: center;
  }
  
  .author-avatar {
    grid-area: avatar;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
    align-self: center;
  }
  
  .author-name {
    grid-area: username;
    font-size: 14px;
    color: #333;
    align-self: center;
  }
  
  .article-likes {
    grid-area: likes;
    font-size: 14px;
    color: #666;
    align-self: center;
  }
  
  .article-snippet {
    grid-area: snippet;
    font-size: 14px;
    color: #777;
    margin: 0;
    align-self: center;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  /* 图片区域样式，保证图片保持合适比例显示 */
  .article-cover {
    grid-area: image;
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* 保持 3:4 的比例（如果需要 1:1 可调整为 1/1） */
    aspect-ratio: 3/ 4;
  }


  .heart.liked {
      color: red;
    }
</style>
