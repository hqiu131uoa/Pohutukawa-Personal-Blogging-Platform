<script>
  import "$lib/css/app.css";
  import { USER_URL } from "$lib/js/api-urls.js";
  import { invalidateAll } from "$app/navigation";
  import { page } from "$app/stores";
  import { current_user } from "$lib/js/stores.js";
  import { isLogged } from "$lib/js/stores.js";

  // 获取当前 URL 路径
  $: path = $page.url.pathname;
  // 从传入的数据中获取用户信息和登录状态
  export let data;
  $: user = data.user;
  $: isLoggedIn = data.isLoggedIn;
  $: if (data?.isLoggedIn !== undefined) {
    $isLogged = data.isLoggedIn;
  }
  $: if (user !== undefined) {
    $current_user = user;
  }

  async function handleLogout() {
    const response = await fetch(`${USER_URL}/logout`, {
      method: "POST",
      credentials: "include"
    });
    await invalidateAll();
  }
</script>

<svelte:head>
  <title>Home</title>
  <!-- 引入 Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Merriweather:wght@300&display=swap" rel="stylesheet">
</svelte:head>

<nav>
  <ul class="navbar">
    <div class="navLeft">
      <!-- 将 Home 改为 "pohutukawa"，并添加 .brand 类 -->
      <li><a href="/" class:active={path === "/"} class="brand">pohutukawa</a></li>
      <li><a href="/articles" class:active={path === "/articles"}>Articles</a></li>
    </div>

    <div class="navRight">
      {#if $isLogged}
      <li>
        <a href={isLoggedIn ? "/about" : "/login"} class:active={path === "/about"}>
          <img width="30" src={user?.avatarUrl || "/favicon.png"} alt="User Icon" />
        </a>
      </li>
      {/if}
      {#if !$isLogged}
        <li><a href="/signup" class:active={path === "/signup"}>Sign up</a></li>
      {/if}
      {#if data.isLoggedIn === true}
        <li><button on:click={handleLogout} class:active={$isLogged}>Logout</button></li>
      {:else}
        <li><a href="/login" class:active={path.startsWith("/login")}>Login</a></li>
      {/if}
    </div>
  </ul>
</nav>

<div class="container">
  <slot />
</div>

<style>
  .navbar {
    background-color: black; /* 背景设为黑色 */
    padding-left: 20px;
    padding-right: 20px;
    box-shadow: 0 5px 3px lightgray;
    display: flex;
    justify-content: space-between;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: 10px;
    color: white; /* 整体字体颜色设为白色 */
  }

  /* 左侧和右侧分组 */
  .navLeft,
  .navRight {
    display: flex;
    align-items: center;
    list-style: none;
    color: white;
  }

  .navbar li {
    padding: 10px;
  }

  .navbar li:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }

  /* 强制覆盖链接的样式 */
  .navbar a {
    color: white !important;
    text-decoration: none;
  }
  .navbar a:visited {
    color: white !important;
  }
  .navbar a:hover {
    color: white !important;
  }

  /* 自定义 .brand 样式：使用 Playfair Display 字体、较大字号、特殊字距等 */
  .brand {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem;
    letter-spacing: 1px;
  }

  .container {
    text-align: center;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 100vw;
    height: 100vh;
    filter: brightness(100%);
  }
</style>
