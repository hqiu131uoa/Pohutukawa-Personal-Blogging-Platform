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

  async function fetchArticles() {
    // const response = await fetch(`${ARTICLE_URL}/articles?search=${searchQuery}&sort=${sortOption}`);
    try {
      const response = await fetch(`${ARTICLE_URL}/query?authorId=${$current_user.id}`);

      if (!response.ok) {
        console.error("Failed to fetch articles:", data.message);
        articles = [];
      } else {
        articles = await response.json();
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
  <div class="sidebar">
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

    {#if isLoading}
      <p>Loading...</p>
    {:else if articles != undefined && articles.length > 0}
      <ul>
        {#each articles as article}
          <li>
            <a href={`/about/myArticles/${article.id}`}>
              <!-- ${article.title} -->
              ${article}
            </a>
          </li>
        {/each}
      </ul>
    {:else}
      <p>No articles currently.</p>
    {/if}
  </div>
  <div>
    <slot class="content" />
  </div>
</div>

<style>
  .container {
    display: flex;
    justify-content: flex-start;
    align-self: start;
  }
  .sidebar {
    width: 20%;
    padding: 1rem;
  }
  .content {
    margin: auto;
    padding: 1rem;
  }
</style>
