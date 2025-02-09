<script>
  import SearchAndSort from "$lib/components/SearchAndSort.svelte";
  import ArticleNavbar from "../../lib/components/ArticleNavbar.svelte";
  import ArticleView from "../../lib/components/ArticleView.svelte";
  import {onMount} from "svelte";
  import {ARTICLE_URL} from "$lib/js/api-urls.js";
  import { selectedArticle,isLogged,current_user } from "$lib/js/stores.js"; 
  

  let searchQuery = "";
  let sortOption = "newest";
  let articles = [];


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


  //  $: filteredArticles = articles.filter(a =>
  //a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
  // a.author.toLowerCase().includes(searchQuery.toLowerCase())
  // );

  // $: sortedArticles = [...filteredArticles].sort((a, b) => {
  //   if (sortOption === "newest") return new Date(b.date) - new Date(a.date);
  //   if (sortOption === "oldest") return new Date(a.date) - new Date(b.date);
  //   if (sortOption === "az") return a.title.localeCompare(b.title);
  //   if (sortOption === "za") return b.title.localeCompare(a.title);
  //   return 0;
  // });

</script>
<!--SearchAndSort-->

<!-- <SearchAndSort searchQuery={searchQuery} sortOption={sortOption} onSearch={handleSearch} onSortChange={handleSortChange} /> -->

<!-- {#if sortedArticles.length > 0}
  {#each sortedArticles as item}
    <ArticleView article={item} author={item.author} />
  {/each}
{:else}
  <p>No matches</p>
{/if} -->



<!--ArticleNavbar-->

<!-- <div class="sidebar">
  <ArticleNavbar {articles} on:ArticleSelected ={e => handleSelectArticle(e.detail)} />
</div> -->

<div class="content">
  <ArticleView bind:article={$selectedArticle} />
  <!-- <p>isLogged:{$isLogged}</p> -->
  <!-- <p>current_user:{$current_user.dob}</p> -->
</div>







