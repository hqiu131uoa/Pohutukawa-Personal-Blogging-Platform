<script>
  // import SearchAndSort from "$lib/components/SearchAndSort.svelte";
  // import ArticleNavbar from "$lib/components/ArticleNavbar.svelte";
  import ArticleView from "$lib/components/ArticleView.svelte";
  import {onMount} from "svelte";
  import {ARTICLE_URL} from "$lib/js/api-urls.js";
  import { selectedArticle } from "$lib/js/stores.js"; 

  let searchQuery = "";
  let sortOption = "newest";
  let articles = [];


  // const fetchArticles = async () => {
  //     const response = await fetch(`${ARTICLE_URL}/articles?search=${searchQuery}&sort=${sortOption}`);
  //     const response = await fetch(`${ARTICLE_URL}`);
  //     const data = await response.json();

  //     if (!response.ok) {
  //         console.error("Failed to fetch articles:", data.message);
  //         articles = [];
  //     } else {
  //         articles = data ;
  //     }
  // };

  
  // onMount(() => {
  //   fetchArticles();
  // });

</script>


<div class="content">
  <!-- <ArticleView bind:article={$selectedArticle} /> -->
   <p>Please select articles to begin.</p>
</div>







