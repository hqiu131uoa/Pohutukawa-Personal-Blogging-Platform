<script>
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { current_user } from "$lib/js/stores.js";

  let articles = [];
  let isLoading = true;
  let errorMessage = "";

  async function fetchArticles() {
    try {
      const response = await fetch(`${ARTICLE_URL}/query?authorId=${$current_user.id}`);
      if (!response.ok) {
        console.error("Failed to fetch articles");
        articles = [];
      } else {
        const data = await response.json();
        articles = Array.isArray(data) ? data.filter(article => article !== null) : [];
        console.log(articles);
      }
    } catch (err) {
      console.error("Error fetching articles:", err);
      errorMessage = "Error loading articles.";
    } finally {
      isLoading = false;
    }
  }

  onMount(() => {
    fetchArticles();
  });
</script>

<div class="container">
  <div class="article-navbar">
    <h2>My Articles</h2>
    {#if isLoading}
      <p>Loading...</p>
    {:else if articles && articles.length > 0}
      <ul>
        {#each articles as article}
          <li>
            <a href={`/about/myArticles/${article.id}`} class="link-button">
              {#if article.cover_url}
                <img src={article.cover_url} alt="Cover" class="cover-image" />
              {/if}
              <span class="article-title">{article.article_title}</span>
            </a>
          </li>
        {/each}
      </ul>
    {:else}
      <p>No articles currently.</p>
    {/if}
  </div>
  <div class="content">
    <slot />
  </div>
</div>

<style>
  /* 外层容器 */
  .container {
  display: flex;
  align-items: flex-start;
  width: 100%;
  margin: 0;
  padding: 0;
}
  /* 修改后的导航栏样式 */
  .article-navbar {
    width: 375px; /* 1.5倍宽度 */
    padding: 1rem;
    background: black;
    color: white;
    margin-top: 0; /* 顶部无间距 */
    border: none;  /* 无圆角 */
    margin-left: 0; 
    /* 去除阴影 */
  }

  .article-navbar h2 {
    margin: 0;
    padding-bottom: 0.5rem;
    font-size: 1.5rem;
    text-align: left;
    /* 底部白色细线分隔 */
    border-bottom: 1px solid white;
  }

  .article-navbar ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .article-navbar li {
    padding: 10px 0;
    border-bottom: 1px solid white;
    display: flex;
    align-items: center;
  }

  /* 最后一个列表项不显示底部分割线 */
  .article-navbar li:last-child {
    border-bottom: none;
  }

  .link-button {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: white;
    width: 100%;
  }

  .cover-image {
    width: 50px;
    height: 50px;
    object-fit: cover;
    margin-right: 10px;
  }

  .article-title {
    font-size: 1rem;
    flex: 1;
    text-align: left;
  }

  .content {
    flex: 1;
    padding: 1rem;
  }
</style>
