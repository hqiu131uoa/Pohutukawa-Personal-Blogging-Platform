<script>
    import { selectedArticle } from "$lib/js/stores.js"; 
    import ArticleNavbar from "../../lib/components/ArticleNavbar.svelte";
    import SearchAndSort from "$lib/components/SearchAndSort.svelte";
    import {onMount} from "svelte";
    let searchQuery = "";
  let sortOption = "newest";
  let articles = [];

  const handleSearch = (query) => {
    searchQuery = query;
    fetchArticles();
  };

  const handleSortChange = (option) => {
    sortOption = option;
    fetchArticles();
  };

  const handleConfirm = () => {
    console.log("Search query:", searchQuery);
    console.log("Sort option:", sortOption);
    fetchArticles();
  };

  function handleSelectArticle(article){
    $selectedArticle = article;
  };

  

  const fetchArticles = async () => {
      // const response = await fetch(`${ARTICLE_URL}/articles?search=${searchQuery}&sort=${sortOption}`);
      const response = await fetch(`${ARTICLE_URL}`);
      const data = await response.json();

      if (!response.ok) {
          console.error("Failed to fetch articles:", data.message);
          articles = [];
      } else {
          articles = data ;
      }
  };

  onMount(() => {
    fetchArticles();
  });

</script>


  <div class="container">
    <div class="sidebar">
      <SearchAndSort class ="rightbar"
      searchQuery={searchQuery} 
      sortOption={sortOption} 
      onSearch={handleSearch} 
      onSortChange={handleSortChange} 
      onConfirm={handleConfirm}
    
    />
      <ArticleNavbar {articles} on:ArticleSelected ={e => handleSelectArticle(e.detail)} />
      
    </div>
  
    <slot />
  </div>


  <style>
    .container {
      display: flex;
    }
    .sidebar {
      width: 20%;
      padding: 1rem;
    }
  
  </style>
  