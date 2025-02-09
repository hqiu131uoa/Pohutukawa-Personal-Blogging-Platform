<script>
  import { selectedArticle } from "$lib/js/stores.js";
  import ArticleNavbar from "$lib/components/ArticleNavbar.svelte";
  import SearchAndSort from "$lib/components/SearchAndSort.svelte";
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { current_user } from '$lib/js/stores.js';

  let searchQuery = "";
  let sortOption = "newest";
  let articles = [];
 

  async function fetchArticles() {
    // const response = await fetch(`${ARTICLE_URL}/articles?search=${searchQuery}&sort=${sortOption}`);
    const response = await fetch(`${ARTICLE_URL}/query?authorId=${$current_user.id}`);
    

    if (!response.ok) {
      console.error("Failed to fetch articles:", data.message);
      articles = [];
    } else {
      articles = await response.json();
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

  function handleSelectArticle(article) {
    $selectedArticle = article;
  }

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
    <ArticleNavbar {articles} on:ArticleSelected={(e) => handleSelectArticle(e.detail)} />
  </div>

  <slot class="content" />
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
