<script>
  export let article = null;
  $: articleId = article && article.id ? Number(article.id) : null;
  console.log("ArticleView - Article Data:", article);
  console.log("ArticleView - Article ID:", articleId);
  import CommentStructure from "./commentStructure.svelte";
  let parentId = null;
  import Likes from '$lib/components/Likes.svelte';
</script>

{#if article}
  <div class="article-view">
    <h1>{article.article_title}</h1>
    <p><em>{article.created_at}</em></p>
    <p><em>{article.user_name}</em></p>
    {#if article.cover_url}
      <img width="800px" src={article.cover_url} alt="Article Cover">
    {/if}
    <div class="content">{@html article.content}</div>

    {#if articleId !== null}
      <Likes type="article" objectId={articleId} />
      <CommentStructure bind:articleId={articleId} parentId={parentId}/>
    {/if}
  </div>
{:else}
  <p>Please select an article to read.</p>
{/if}

<style>
  .article-view {
    padding: 20px;
    background: #f4f4f4;
    border-radius: 8px;
    border: 1px solid #ddd; /* 使用细线边框替换阴影 */
    text-align: left;
  }
  
  h1 {
    font-size: 24px;
    margin-bottom: 10px;
  }
  
  p {
    color: #777;
  }
  
  .content {
    margin-top: 20px;
    font-size: 16px;
    line-height: 1.6;
    text-align: left;
  }

</style>
