<script>
  import { onMount } from "svelte";
  import { USER_URL } from "$lib/js/api-urls.js";

  export let articles = [];
  export let onArticleSelected = () => {};

  let isLoading = true;
  let defaultArticles = [];

  
  const fetchLatestArticles = async () => {
    try {
      const response = await fetch(`${USER_URL}/articles?limit=5&sort=newest`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch latest articles.");
      }

      articles = data.results || [];  
    } catch (error) {
      console.error("Error fetching latest articles:", error);
      defaultArticles = [];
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
  {:else if articles.length > 0}
    <ul>
      {#each articles as article}
        <li>
          <button class="link-button" on:click={() => onArticleSelected(article)}>{article.title}</button>
        </li>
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
