<script>
  import TinyEditor from "$lib/components/TinyEditor.svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { current_user } from "$lib/js/stores.js";
  import { goto } from "$app/navigation";
  import { invalidateAll } from "$app/navigation";

  // Initialize post data variables
  let postContent = ''; 
  let title = "";
  let uploadedImage = null;
  
  // Submit the new article to the backend
  async function submitPost() {
    const formData = new FormData();
    formData.append('article_title', title);
    formData.append('user_id', $current_user.id);
    console.log($current_user);
    console.log(postContent);
    formData.append('content', postContent);

    // Append image data if available
    if (uploadedImage) {
      if (uploadedImage.file) {
        formData.append('cover', uploadedImage.file);
      } else if (uploadedImage.url) {
        formData.append('cover_url', uploadedImage.url);
      }
    }
  
    try {
      const response = await fetch(`${ARTICLE_URL}`, {
        method: 'POST',
        credentials: 'include',
        body: formData
      });

      if (response.ok) {
        console.log('upload sucessful!');
        invalidateAll();
        setTimeout(() => goto("/about/myArticles", { replaceState: true }), 1000);
      } else {
        console.error('upload failed!');
      }
    } catch (error) {
      console.error('request error:', error);
    }
  };
</script>

<svelte:head>
  <title>Wrting New Article</title>
</svelte:head>

<div class="article-editor">
  <input
    type="text"
    placeholder="Title "
    bind:value={title}
    class="title-input"
  />
</div>
  
<TinyEditor bind:value={postContent} 
  imageUploadHandler={(blobInfo, success, failure) => {
    // Custom image upload handler: convert blob to File and return a temporary URL
    try {
      const file = blobInfo.blob();
      const filename = blobInfo.filename();

      uploadedImage = { file, filename };

      const tempUrl = URL.createObjectURL(file);
      success(tempUrl); 
    } catch (error) {
      failure('upload failed!');
    }
  }}/>
  
<button on:click={submitPost}>Post your article</button>

<style>
  .article-editor {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .title-input {
    font-size: 1.5rem;
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 0.25rem;
    width: 100%;
  } 
</style>
