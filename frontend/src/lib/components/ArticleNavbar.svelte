<script>
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import {createEventDispatcher} from "svelte";
  const dispatch = createEventDispatcher();
  

  export let articles = [];
 

  function onArticleSelected (article){
    dispatch(`ArticleSelected`,article);
    console.log(article);
  }

  let isLoading = true;
  let defaultArticles = [];

 
  
  const fetchLatestArticles = async () => {
  try {
    // 使用 orderBy 而非 sort
    const response = await fetch(`${ARTICLE_URL}?limit=5&orderBy=newest`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch latest articles.");
    }

    // 注意这里如果后端返回 { articles, page, limit }，需要取出 articles 数组
    articles = data.articles;  
  } catch (error) {
    console.error("Error fetching latest articles:", error);
    // 防止 articles 为空或为 null
    articles = [];
  } finally {
    isLoading = false;
  }
};
  // Fetch latest articles 
  onMount(() => {
    fetchLatestArticles();
  });
</script>

<div class="article-navbar">
  <h2>Latest Articles</h2>
  {#if isLoading}
  <p>Loading...</p>
{:else if articles && articles.length > 0}
  <ul>
    {#each articles as article (article.id)}
      {#if article}
        <li>
          <button class="link-button" on:click={() => onArticleSelected(article)}>
            {article.article_title}
          </button>
        </li>
      {/if}
    {/each}
  </ul>
{:else}
  <p>No article matches.</p>
{/if}
</div>

<style>
  .article-navbar {
    width: 250px;
    padding: 1px;
    background: #f8f9fa;
    border-radius: 8px;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  }

  h2 {
    font-size: 18px;
    margin-bottom: 1px;
  }

  ul {
    padding-left: 0;
    list-style: none;
  }

  li {
    margin-bottom: 1px;
  }

  p {
    color: gray;
  }

  .link-button {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    color: #007bff;
    cursor: pointer;
    text-decoration: underline;
  }

  .link-button:hover {
    color: #0056b3;
  }
</style>
