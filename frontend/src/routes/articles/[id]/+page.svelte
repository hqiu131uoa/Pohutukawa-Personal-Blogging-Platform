<script>
  import { page } from "$app/stores";
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import ArticleView from "$lib/components/ArticleView.svelte";

  let article = null;
  let articleId = null;

  // 监听 URL 变化，获取 `id`
  $: articleId = $page.params.id ? Number($page.params.id) : null;

  async function fetchArticleById(id) {
  if (!id) return;
  try {
    const response = await fetch(`${ARTICLE_URL}/${id}`);
    const data = await response.json();
    
    if (response.ok) {
      article = Array.isArray(data) && data.length > 0 ? data[0] : null; // ✅ 取数组第一个元素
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

  // 只有当 articleId 确定非空时才执行
  $: if (articleId !== null) {
    fetchArticleById(articleId);
  };
</script>

{#if article}
  <ArticleView {article} />
{:else}
  <p>Loading...</p>
{/if}