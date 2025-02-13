<script>
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  // Received articles array and expanded mode flag.
  // expanded: true → full mode (no specific article selected, shows longer snippet)
  // expanded: false → detail mode (article selected, shows shorter snippet)
  export let articles = [];
  export let expanded = false;

  // Dispatch event when an article is selected
  function onArticleSelected(article) {
    dispatch("ArticleSelected", article);
    console.log(article);
  }

  let isLoading = true;

  // Fetch the latest articles (limit 5, sorted by newest)
  const fetchLatestArticles = async () => {
    try {
      const response = await fetch(`${ARTICLE_URL}?limit=5&orderBy=newest`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch latest articles.");
      }
      articles = data.articles;
    } catch (error) {
      console.error("Error fetching latest articles:", error);
      articles = [];
    } finally {
      isLoading = false;
    }
  };

  // Fetch articles when the component mounts
  onMount(() => {
    fetchLatestArticles();
  });
</script>

<div class="article-navbar">
  <h2>Latest Articles</h2>

  {#if isLoading}
    <p>Loading...</p>
  {:else if articles && articles.length > 0}
    <div class="article-list">
      {#each articles as article (article.id)}
        <!-- Set grid layout based on the 'expanded' prop:
             'grid-full' (expanded=true): image spans 3 rows, longer snippet
             'grid-detail' (expanded=false): image spans 2 rows, shorter snippet -->
        <button 
          class="article-item {expanded ? 'grid-full' : 'grid-detail'}" 
          class:no-cover={!article.cover_url} 
          on:click={() => onArticleSelected(article)}
        >
          <!-- Row 1: Article Title -->
          <h3 class="article-title">{article.article_title}</h3>
          
          <!-- Row 2: Author avatar, username, likes -->
          <img
            class="author-avatar"
            src={article.avatarUrl || "/default-avatar.png"}
            alt="Avatar"
          />
          <span class="author-name">{article.user_name}</span>
          <span class="article-likes">
            {article.like_count} <span class="heart liked">♥</span>
          </span>
          
          <!-- Row 3: Article snippet -->
          <!-- Display different snippet lengths based on 'expanded':
               150 characters in full mode; 50 characters in detail mode -->
          <p class="article-snippet">
            {article.content.replace(/<[^>]*>/g, "").slice(0, expanded ? 150 : 50)}...
          </p>
          
          <!-- Cover image: displayed only if exists -->
          {#if article.cover_url}
            <img class="article-cover" src={article.cover_url} alt="Cover" />
          {/if}
        </button>
      {/each}
    </div>
  {:else}
    <p>No article matches.</p>
  {/if}
</div>

<style>
  .article-navbar {
    padding: 1rem;
  }
  
  .article-navbar h2 {
    margin-bottom: 1rem;
    text-align: center;
  }
  
  .article-list {
    display: flex;
    flex-direction: column;
  }
  
  /* Fixed height to ensure each article item occupies the same area */
  .article-item {
    display: grid;
    gap: 5px;
    background: none;
    text-align: left;
    cursor: pointer;
    transition: background 0.2s ease-in-out;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    padding: 10px;
    height: 200px; /* Adjust as needed */
  }
  
  .article-item:hover {
    background: #f9f9f9;
  }
  
  /* --- Full mode (expanded=true) ---
       Grid layout: image spans 3 rows, longer snippet */
  .article-item.grid-full {
    grid-template-areas:
      "title  title  title  image"
      "snippet snippet snippet image"
      "avatar username likes image";
    grid-template-columns: 3fr 3fr 3fr 6fr;
    grid-template-rows: 1fr 1fr 1fr;
  }
  
  /* --- Detail mode (expanded=false) ---
       Grid layout: image in the second row only, shorter snippet */
  .article-item.grid-detail {
    grid-template-areas:
      "title  title  title  title"
      "snippet snippet snippet image"
      "avatar username likes .";
    grid-template-columns: 3fr 3fr 3fr 4fr;
    grid-template-rows: 2fr 1fr 4fr;
  }
  
  /* When no cover image exists, remove the image area */
  .article-item.no-cover.grid-full,
  .article-item.no-cover.grid-detail {
    grid-template-areas:
      "title  title  title  ."
      "snippet snippet snippet ."
      "avatar username likes .";
    grid-template-columns: 3fr 3fr 3fr 4fr;
  }
  
  /* Styling for individual areas */
  .article-title {
    grid-area: title;
    font-size: 18px;
    font-weight: bold;
    margin: 0;
    align-self: center;
  }
  
  .author-avatar {
    grid-area: avatar;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
    align-self: center;
  }
  
  .author-name {
    grid-area: username;
    font-size: 14px;
    color: #333;
    align-self: center;
  }
  
  .article-likes {
    grid-area: likes;
    font-size: 14px;
    color: #666;
    align-self: center;
  }
  
  .article-snippet {
    grid-area: snippet;
    font-size: 14px;
    color: #777;
    margin: 0;
    align-self: center;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  /* Cover image styling: maintain proper aspect ratio */
  .article-cover {
    grid-area: image;
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* Maintain a 3:4 aspect ratio; adjust if needed */
    aspect-ratio: 3 / 4;
  }

  .heart.liked {
    color: red;
  }
</style>
