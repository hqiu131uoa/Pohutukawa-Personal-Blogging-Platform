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


 
</script>


<div class="content">
   <p>Please select articles to begin.</p>
</div>







