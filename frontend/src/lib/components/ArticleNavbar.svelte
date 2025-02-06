<script>
  import { onMount } from "svelte";
  import { USER_URL } from "$lib/js/api-urls.js";

  let articles = [];
  let isLoading = true;

  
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
  {:else if articles.length > 0}
    <ul>
      {#each articles as article}
        <li>
          <a href={`/articles/${article.id}`}>{article.title}</a>
        </li>
      {/each}
    </ul>
  {:else}
    <p>No articles found.</p>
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

  a {
    text-decoration: none;
    color: #007bff;
    font-size: 16px;
    transition: color 0.3s;
  }

  a:hover {
    color: #0056b3;
  }

  p {
    color: gray;
  }
</style>
