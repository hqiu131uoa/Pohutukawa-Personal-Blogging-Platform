<script>
  // Import necessary modules, components, and functions
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { current_user, isLogged } from "$lib/js/stores.js";
  import CommentStructure from "./commentStructure.svelte";
  import Likes from "$lib/components/Likes.svelte";
  import TinyEditor from "$lib/components/TinyEditor.svelte";
  import { goto } from "$app/navigation";
  import { invalidateAll } from "$app/navigation";
  import { tick } from "svelte";

  // Prop: article object passed from parent component
  export let article = null;
  // Local state: editing mode toggle
  let editing = false;

  // Initialize edit fields from article if available
  let editTitle = article ? article.article_title : "";
  let editContent = article ? article.content : "";
  let editCover = null;

  // Reactive: derive articleId from the article object
  $: articleId = article ? article.id : null;

  // When not editing, ensure edit fields reflect the current article
  $: if (article && !editing) {
    editTitle = article.article_title;
    editContent = article.content;
  }

  // Image upload handler (original Chinese comment "
  function handleImageUpload(blobInfo, success, failure) {
    try {
      const file = blobInfo.blob();
      const filename = blobInfo.filename();
      // Save uploaded image information
      editCover = { file, filename };
      const tempUrl = URL.createObjectURL(file);
      success(tempUrl);
    } catch (error) {
      failure("upload failed!");
    }
  }

  // Submit the edited article update (original Chinese comment "
  async function submitEdit() {
    const formData = new FormData();
    formData.append("article_title", editTitle);
    formData.append("content", editContent);
    formData.append("user_id", $current_user.id);

    // Append new cover if available; otherwise, keep existing cover URL
    if (editCover) {
      if (editCover.file) {
        formData.append("cover", editCover.file);
      } else if (editCover.url) {
        formData.append("cover_url", editCover.url);
      }
    } else if (article.cover_url) {
      formData.append("cover_url", article.cover_url);
    }

    try {
      const response = await fetch(`${ARTICLE_URL}/${article.id}`, {
        method: "PATCH",
        credentials: "include",
        body: formData
      });
      if (response.ok) {
        const updatedArticle = await fetchAndUpdate();
        article = updatedArticle;
        editing = false;
      } else {
        console.error("Update failed!");
      }
    } catch (error) {
      console.error("Error updating article:", error);
    }
  }

  // Fetch the updated article from the backend and update local article data
  async function fetchAndUpdate() {
    const response = await fetch(`${ARTICLE_URL}/${article.id}`);
    if (!response.ok) {
      console.error("Failed to fetch article");
      article = null;
    } else {
      const data = await response.json();
      article = Array.isArray(data) && data.length ? data[0] : null;
      return article;
    }
  }

  // Delete the current article and navigate away after deletion
  async function handleDelete() {
    try {
      const response = await fetch(`${ARTICLE_URL}/${article.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (response.status === 404) {
        return;
      }
      fetchAndUpdate();
      await tick();
      goto("/about/myArticles", { replaceState: true });
      setTimeout(() =>{
        goto("/about/myArticles", { replaceState: true });
        window.location.reload();
      } , 2000);
      
    } catch (error) {
      console.error("Error updating article:", error);
    }
  }
</script>

{#if article}
  <div class="article-view">
    {#if editing}
      <!-- Editing mode  -->
      <form class="edit-form">
        <span>Title:</span>
        <input type="text" bind:value={editTitle} />

        <span>Content:</span>
        <TinyEditor bind:value={editContent} imageUploadHandler={handleImageUpload} />

        <div class="cover-preview">
          <p>Current Cover:</p>
          {#if article.cover_url}
            <img src={article.cover_url} alt="Current_cover_image" />
          {/if}
        </div>
        <div class="buttons">
          <button on:click={submitEdit}>Confirm</button>
          <button on:click={() => (editing = false)}>Cancel</button>
          <button on:click={handleDelete}>Delete this article</button>
        </div>
      </form>
    {:else}
      <!-- Display mode  -->
      <div class="title-container">
        <h1>{article.article_title}</h1>
        <button class="edit-button" on:click={() => (editing = true)}>Edit</button>
      </div>
      <p><em>{article.created_at}</em></p>
      <p><em>{article.user_name}</em></p>
      {#if article.cover_url}
        <img src={article.cover_url} alt="Cover_image" />
      {/if}
      <div class="content">{@html article.content}</div>
      {#if article.id}
        <Likes type="article" objectId={article.id} />
        <CommentStructure bind:articleId={article.id} parentId={null} />
      {/if}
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
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    text-align: left;
  }
  /* Title container: Flex layout to align title left and edit button right*/
  .title-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  h1 {
    font-size: 24px;
    margin: 0;
  }
  /* Edit button style */
  .edit-button {
    padding: 0.5rem 1rem;
    border: none;
    background: #007bff;
    color: white;
    cursor: pointer;
    border-radius: 4px;
  }
  .edit-button:hover {
    background: #0056b3;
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
  .edit-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .buttons {
    display: flex;
    gap: 1rem;
  }
  button {
    padding: 0.5rem 1rem;
    border: none;
    background: #007bff;
    color: white;
    cursor: pointer;
    border-radius: 4px;
  }
  button:hover {
    background: #0056b3;
  }
</style>
