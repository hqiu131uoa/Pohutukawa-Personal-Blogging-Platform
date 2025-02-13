<script>
  // Import dependencies and components
  import { page } from "$app/stores";
  // import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import ArticleView from "$lib/components/ArticleView.svelte";

  let article = null;
  let articleId = null;

  // Extract article ID from route parameters and convert to number
  $: articleId = $page.params.id ? Number($page.params.id) : null;

  // Fetch article data by ID from the API
  async function fetchArticleById(id) {
    if (!id) return;
    try {
      const response = await fetch(`${ARTICLE_URL}/${id}`);
      const data = await response.json();
      
      if (response.ok) {
        // If data is an array, use the first element as the article
        article = Array.isArray(data) && data.length > 0 ? data[0] : null; 
        console.log("Fetched article:", article);
      } else {
        console.error("Failed to fetch article:", data.message);
        article = null;
      }
    } catch (err) {
      console.error("Error fetching article:", err);
      article = null;
    }
  }

  // fetch article whenever articleId changes
  $: if (articleId !== null) {
    fetchArticleById(articleId);
  };
</script>

{#if article}
  <ArticleView {article} />
{:else}
  <p>Loading...</p>
{/if}
