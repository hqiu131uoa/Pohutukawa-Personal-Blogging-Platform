<script>
  import MyArticleView from "$lib/components/MyArticleView.svelte";
  // export let data;
  // $: article = data.currentArticle;
  // $: author = data.author;
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { current_user } from "$lib/js/stores.js";
  import {page} from "$app/stores";
  $: id = $page.params.id;
  // let searchQuery = "";
  // let sortOption = "newest";
  let article = null;
  let isLoading = true;


  async function fetchArticle() {
    try {
      const response = await fetch(`${ARTICLE_URL}/${id}`); 
      if (!response.ok) {
        console.error("Failed to fetch article");
        article = null;
      } else {
        const data = await response.json();
        article = Array.isArray(data) && data.length ? data[0] : null;
      }
    } finally {
      isLoading = false;
      console.log("Fetched article:", article);
    }
  }


  onMount(() => {
    fetchArticle();
  });
  $: if ($page.params.id) {
    fetchArticle();
  }
</script>

{#if isLoading}
  <p>Loading...</p>
{:else if article}
  <MyArticleView {article} />
{:else}
  <p>Article not found.</p>
{/if}
