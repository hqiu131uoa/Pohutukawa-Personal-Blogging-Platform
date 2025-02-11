<script>
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { current_user, isLogged } from "$lib/js/stores.js";
  import CommentStructure from "./commentStructure.svelte";
  import Likes from "$lib/components/Likes.svelte";
  import TinyEditor from "$lib/components/TinyEditor.svelte";

  export let article = null;
  let editing = false;

  let editTitle = article ? article.article_title : "";
  let editContent = article ? article.content : "";
  let editCover = null;

  $: articleId = article ? article.id : null;


  $: if (article && !editing) {
    editTitle = article.article_title;
    editContent = article.content;
  }

  

  // 图片上传处理函数，模仿 TinyEditor 的处理逻辑
  function handleImageUpload(blobInfo, success, failure) {
    try {
      const file = blobInfo.blob();
      const filename = blobInfo.filename();
      editCover = { file, filename }; // 保存新上传的图片信息
      const tempUrl = URL.createObjectURL(file);
      success(tempUrl);
    } catch (error) {
      failure("upload failed!");
    }
  }

  // 提交编辑后的更新
  async function submitEdit() {
    const formData = new FormData();
    formData.append("article_title", editTitle);
    // 注意：这里保证即使未修改，也会发送原始内容
    formData.append("content", editContent);
    formData.append("user_id", $current_user.id);

    // 处理封面图片：如果用户上传了新图片，则提交该文件；否则提交原封面 URL（如果存在）
    if (editCover) {
      if (editCover.file) {
        formData.append("cover", editCover.file);
      } else if (editCover.url) {
        formData.append("cover_url", editCover.url);
      }
    } else if (article.cover_url) {
      formData.append("cover_url", article.cover_url);
    }

    // 如果后端要求其他字段（例如 created_at 等），也可以在此添加

    try {
      const response = await fetch(`${ARTICLE_URL}/${article.id}`, {
        method: "PATCH",
        credentials: "include",
        body: formData
      });
      if (response.ok) {
        // get the article object from the backend
         const updatedArticle = await fetchAndUpdate();
        article = updatedArticle; // refresh the page
        editing = false; // leave edition mode
      } else {
        console.error("Update failed!");
      }
    } catch (error) {
      console.error("Error updating article:", error);
    }
  }

  async function fetchAndUpdate() {
    const response =await fetch(`${ARTICLE_URL}/${article.id}`);
    if (!response.ok) {
        console.error("Failed to fetch article");
        article = null;
      } else {
        const data = await response.json();
        article = Array.isArray(data) && data.length ? data[0] : null;
        return article;
      }  
  }
</script>

{#if article}
  <div class="article-view">
    {#if editing}
      <!-- edition mode -->
      <form class="edit-form">
        <span>Title:</span>
        <input type="text" bind:value={editTitle} />

        <span>Content:</span>
        <!-- 使用 TinyEditor 进行内容编辑，同时传入 imageUploadHandler 以支持封面图片更新 -->
        <TinyEditor bind:value={editContent} imageUploadHandler={handleImageUpload} />

        <!-- 显示当前封面图片预览（如果有的话） -->
        <div class="cover-preview">
          <p>Current Cover:</p>
          {#if article.cover_url}
            <img src={article.cover_url} alt="Current_cover_image" />
          {/if}
        </div>
        <div class="buttons">
          <button on:click={submitEdit}>Confirm</button>
          <button on:click={() => (editing = false)}>Cancel</button>
        </div>
      </form>
    {:else}
    <!-- display mode -->
      <h1>{article.article_title}</h1>
      <p><em>{article.created_at}</em></p>
      <p><em>{article.user_name}</em></p>
      <img src={article.cover_url} alt="Cover_image" />
      <div class="content">{@html article.content}</div>
      <button on:click={() => (editing = true)}>Edit</button>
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
