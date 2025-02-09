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
    {/if}
  </ul>
</nav>

<div class="container">
  <slot />
</div>

<style>
  .navbar {
    background-color: rgb(191, 189, 180);
    padding-left: 20px;
    padding-right: 20px;
    box-shadow: 0 5px 3px lightgray;
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 10px;

    & li {
      padding: 10px;

      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
    }
  }
</style>
