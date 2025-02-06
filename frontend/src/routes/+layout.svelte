<script>

  import "$lib/css/app.css";
  import { USER_URL } from "$lib/js/api-urls.js";
  import { invalidateAll } from '$app/navigation'
  import { page } from "$app/stores";
  $: path = $page.url.pathname;

//   import Navbar from '$lib/components/Navbar.svelte';

  export let data;
</script>


<!-- <nav>
  <ul class="navbar">
    <li><a href="/" class:active={path === "/"}>Home</a></li>
    <li><a href="/signup" class:active={path === "/signup"}>Sign up</a></li>
    {#if data.isLoggedIn === true}
     <li><button on:click={handleLogout}>Logout</button></li>
     {:else}
     <li><a href="/login" class:active={path.startsWith("/login")}>Login</a></li>
     {/if}
    <li><a href="/articles" class:active={path === "/articles"}>Artciles</a></li>
    <!-- {#if data.isLoggedIn === true} -->
    <li><a href="/about" class:active={path === "/about"}>About Me</a></li>
    <!-- {/if} -->
  </ul>
</nav> -->

<!-- <Navbar {data} /> -->


<div class="container">
  <slot />
</div>

<style>
  .container {
    padding: 20px;
  }
</style>
