<script>
  import { selectedArticle } from "$lib/js/stores.js";
  import ArticleNavbar from "$lib/components/ArticleNavbar.svelte";
  import SearchAndSort from "$lib/components/SearchAndSort.svelte";
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { current_user } from "$lib/js/stores.js";

  let searchQuery = "";
  let sortOption = "newest";
  let articles = [];
  let isLoading = true;
  let errorMessage = "";
  async function fetchArticles() {
    // const response = await fetch(`${ARTICLE_URL}/articles?search=${searchQuery}&sort=${sortOption}`);
    try {
      const response = await fetch(`${ARTICLE_URL}/query?authorId=${$current_user.id}`);
      // const response = await fetch(`${ARTICLE_URL}`);

      if (!response.ok) {
        console.error("Failed to fetch articles:", data.message);
        articles = [];
      } else {
        const data = await response.json();
      articles = Array.isArray(data) ? data.filter(article => article !== null) : [];
      console.log(articles);
      }
    } finally {
      isLoading = false;
    }
  }

  // const handleSearch = (query) => {
  //   searchQuery = query;
  //   fetchArticles();
  // };

  // const handleSortChange = (option) => {
  //   sortOption = option;
  //   fetchArticles();
  // };

  // const handleConfirm = () => {
  //   console.log("Search query:", searchQuery);
  //   console.log("Sort option:", sortOption);
  //   fetchArticles();
  // };

  // function handleSelectArticle(article) {
  //   $selectedArticle = article;
  // }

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
              {article.article_title}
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

<!-- <style>
   .container {
    display: flex;
    justify-content: flex-start;
    align-self: start;
  }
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
  .content {
    margin: auto;
    padding: 1rem;
  } 
</style> -->

<!-- <SearchAndSort
      {searchQuery}
      {sortOption}
      onSearch={handleSearch}
      onSortChange={handleSortChange}
    /> -->
<!-- <ArticleNavbar {articles} on:ArticleSelected={(e) => handleSelectArticle(e.detail)} /> -->
<!-- <nav>
      <header>My Articles:</header>
      <ul>
        {#each articles as article}
        <li>
          <a href = {`/about/myArticles/${article.id}`}>${article.title}</a>
        </li>
      {/each}
      </ul>
     </nav> -->
<style>
  .container {
    display: flex;
    align-items: flex-start;
  }

  .article-navbar {
    width: 250px;
    padding: 1px;
    background: #f8f9fa;
    border-radius: 8px;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  }

  .content {
    flex: 1;
    padding: 1rem;
  }
</style>
