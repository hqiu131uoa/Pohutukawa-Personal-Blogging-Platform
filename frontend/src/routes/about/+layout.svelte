<script>
  import { USER_URL } from "$lib/js/api-urls.js";
  import { page } from "$app/stores";
  $: path = $page.url.pathname;
  export let data;
</script>

<nav>
  <ul class="navbar">
    <li><a href="/about" class:active={path === "/about"}>Profile</a></li>
    <li>
      <a href="/about/myArticles" class:active={path === "/about/myArticles"}>My Articles</a>
    </li>
    {#if data.isLoggedIn === true}
      <li>
        <a href="/about/edit" class:active={path === "/about/edit"}>Edit Profile</a>
      </li>
      <li>
        <a href="/about/newArticle" class:active={path === "/about/newArticle"}>WriteArticle</a>
      </li>
      <!-- <li><a href="/about/subsribe" class:active={path === "/about/subsribe"}>Subscription</a></li> -->
    {/if}
  </ul>
</nav>

<div class="container">
  <slot />
</div>

<style>
  nav {
    width: 100%;
  }
  
  .navbar {
    background-color: #fff;         
    color: #000;                    
    padding-left: 20px;
    padding-right: 20px;
    border-bottom: 1px solid #ccc;     
    display: flex;
    list-style: none;
    margin: 0;                  
    padding: 0;                      
    gap: 10px;
  }
  
  .navbar li {
    padding: 10px;
  }
  
  .navbar li:hover {
    background-color: rgba(0, 0, 0, 0.05);  
  }
  
  .navbar a {
    text-decoration: none;
    color: inherit;  
  }
  
  .navbar a.active {
    font-weight: bold;
    border-bottom: 2px solid #000;
  }
</style>
