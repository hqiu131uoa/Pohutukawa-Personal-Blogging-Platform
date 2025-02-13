<script>
  import { selectedArticle } from "$lib/js/stores.js"; 
  import ArticleNavbar from "$lib/components/ArticleNavbar.svelte";
  import SearchAndSort from "$lib/components/SearchAndSort.svelte";
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";

  let searchQuery = "";
  let sortOption = "newest";
  let searchType = "title"; // 默认按标题搜索
  let articles = [];
  let pageNumber = 1;
  let limit = 10;

  async function fetchArticles() {
    const url = `${ARTICLE_URL}?search=${encodeURIComponent(searchQuery)}&orderBy=${encodeURIComponent(sortOption)}&searchType=${encodeURIComponent(searchType)}&page=${pageNumber}&limit=${limit}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      console.error("Failed to fetch articles:", data.error || data.message);
      articles = [];
    } else {
      articles = data.articles || data;
    }
  }
// Handle search query changes and refresh articles
  const handleSearch = (query) => {
    searchQuery = query;
    pageNumber = 1;
    fetchArticles();
  };
// Handle sort option changes and refresh articles
  const handleSortChange = (option) => {
    sortOption = option;
    pageNumber = 1;
    fetchArticles();
  };
// Update search, sort, and search type from child component event
  const handleConfirm = (event) => {
    const { search, sort, searchType: mode } = event.detail;
    searchQuery = search;
    sortOption = sort;
    searchType = mode;
    pageNumber = 1;
    fetchArticles();
  };
// Navigate to the selected article detail page
  function handleSelectArticle(article) {
    goto(`/articles/${article.id}`);
  }

// Pagination: go to previous page if available
  function prevPage() {
    if (pageNumber > 1) {
      pageNumber -= 1;
      fetchArticles();
    }
  }
// Pagination: go to next page
  function nextPage() {
    pageNumber += 1;
    fetchArticles();
  }

  onMount(() => {
    fetchArticles();
  });

  $: isArticleDetail = $page.params.id !== undefined;
</script>

{#if isArticleDetail}
  <!-- Detail mode: Sidebar is minimized and article content is displayed on the right -->
  <div class="container with-detail">
    <div class="sidebar">
      <div class="search-sort-container">
        <SearchAndSort 
          {searchQuery} 
          {sortOption} 
          bind:searchType
          onSearch={handleSearch} 
          onSortChange={handleSortChange}
          on:updateArticles={handleConfirm}
        />
      </div>
       <!-- In detail mode, the navbar is not expanded -->
      <ArticleNavbar {articles} expanded={false} on:ArticleSelected={e => handleSelectArticle(e.detail)} />
      <div class="pagination">
        <button on:click={prevPage} disabled={pageNumber === 1}>Previous</button>
        <span>Page {pageNumber}</span>
        <button on:click={nextPage}>Next</button>
      </div>
    </div>
    <div class="content">
      <slot />
    </div>
  </div>
{:else}
   <!-- Full mode: Centered sidebar with expanded SearchAndSort component -->
  <div class="container full">
    <div class="sidebar">
      <div class="search-sort-container">
        <SearchAndSort 
          {searchQuery} 
          {sortOption} 
          bind:searchType
          onSearch={handleSearch} 
          onSortChange={handleSortChange}
          on:updateArticles={handleConfirm}
        />
      </div>
       <!-- In full mode, pass expanded as true -->
      <ArticleNavbar {articles} expanded={true} on:ArticleSelected={e => handleSelectArticle(e.detail)} />
      <div class="pagination">
        <button on:click={prevPage} disabled={pageNumber === 1}>Previous</button>
        <span>Page {pageNumber}</span>
        <button on:click={nextPage}>Next</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .container {
    width: 100%;
    max-width: 1800px;
    margin: 0 auto;
    padding: 1rem;
  }
  
  .container.with-detail {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 30px;
  }
  .container.with-detail .sidebar {
    width: 25%;
    max-width: 350px;
    padding: 1rem;
  }
  .container.with-detail .content {
    flex-grow: 1;
    max-width: 75%;
    padding: 1rem;
  }

  .container.full {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
  }
  .container.full .sidebar {
    width: 100%;
    max-width: 900px;
    padding: 1rem;
    text-align: center;
  }
  .container.full .sidebar .search-sort-container {
    width: 100%;
    text-align: left;
    margin-bottom: 1rem;
  }
  .search-sort-container {
    margin-left: 20px;
  }

  .pagination {
    margin-top: 1rem;
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .pagination button {
    padding: 6px 12px;
    font-size: 14px;
    border: none;
    border-radius: 4px;
    background-color: #007bff;
    color: white;
    cursor: pointer;
  }
  .pagination button:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }

  @media (max-width: 800px) {
    .container.with-detail {
      flex-direction: column;
      gap: 0;
      padding: 1rem;
    }
    .container.with-detail .sidebar {
      display: none;
    }
    .container.with-detail .content {
      max-width: 100%;
      padding: 1rem;
    }
  }
</style>
