<script>
  import SearchAndSort from "$lib/components/SearchAndSort.svelte";
  import ArticleNavbar from "../../lib/components/ArticleNavbar.svelte";

  let searchQuery = "";
  let sortOption = "newest";

  function handleSearch(query) {
    searchQuery = query;
  }

  function handleSortChange(option) {
    sortOption = option;
  }

  function handleConfirm() {
    console.log("Search query:", searchQuery);
    console.log("Sort option:", sortOption);
  }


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

<!-- <SearchAndSort searchQuery={searchQuery} sortOption={sortOption} onSearch={handleSearch} onSortChange={handleSortChange} />

{#if sortedArticles.length > 0}
  {#each sortedArticles as item}
    <ArticleView article={item} author={item.author} />
  {/each}
{:else}
  <p>No matches</p>
{/if} -->

<SearchAndSort 
  searchQuery={searchQuery} 
  sortOption={sortOption} 
  onSearch={handleSearch} 
  onSortChange={handleSortChange} 
  onConfirm={handleConfirm}

/>

<!--ArticleNavbar-->

<div class="sidebar">
    <ArticleNavbar />
</div>






