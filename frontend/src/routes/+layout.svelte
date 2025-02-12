<script>
  import "$lib/css/app.css";
  import { USER_URL } from "$lib/js/api-urls.js";
  import { invalidateAll } from "$app/navigation";
  import { page } from "$app/stores";

  import { current_user } from "$lib/js/stores.js";
  import { isLogged } from "$lib/js/stores.js";


  $: path = $page.url.pathname;
  $: user = data.user;
  $: isLoggedIn = data.isLoggedIn;
  $: if (data?.isLoggedIn !== undefined) {
    $isLogged = data.isLoggedIn;
  }

  export let data;
  $: if (user !== undefined) {
    $current_user = user;
  }

  console.log(user);

  async function handleLogout() {
    const response = await fetch(`${USER_URL}/logout`, {
      method: "POST",
      credentials: "include"
    });
    await invalidateAll();
  }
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
  
    <li>
      <a href={isLoggedIn ? "/about" : "/login"} class:active={path === "/about"}>
        <img width="30" src={user?.avatarUrl || "/favicon.png"} alt="User Icon" />
      </a>
    </li>
 
  </ul>
</nav> -->

<nav>
  <ul class="navbar">
    <div class="navLeft"> 
    <li>
      <a href={isLoggedIn ? "/about" : "/login"} class:active={path === "/about"}>
        <img width="30" src={user?.avatarUrl || "/favicon.png"} alt="User Icon" />
      </a>
    </li>

    <li><a href="/" class:active={path === "/"}>Home</a></li>
    <li><a href="/articles" class:active={path === "/articles"}>Artciles</a></li>
     
  </div>

    <div class="navRight" > 
    <li><a href="/signup" class:active={path === "/signup"}>Sign up</a></li>
    {#if data.isLoggedIn === true}
      <li><button on:click={handleLogout}>Logout</button></li>
    {:else}
      <li><a href="/login" class:active={path.startsWith("/login")}>Login</a></li>
    {/if}
    </div>


    <!-- {#if data.isLoggedIn === true} -->
    
    <!-- {/if} -->
    <!-- <img width=30 src={user.avatarUrl} alt="userIcon"> -->
  </ul>
</nav>

<div class="container">
  <slot />
</div>

<style>
  .navbar {
    background-color: rgba(113, 114, 113, 0.025);
    padding-left: 20px;
    padding-right: 20px;
    box-shadow: 0 5px 3px lightgray;
    display: flex;
    justify-content: space-between;
    list-style: none;
    margin: 0px;
    padding: 0;
    /* display: flex; */
    gap: 10px;
    
    color: #333 (Dark Gray);

    & li {
      padding: 10px;

      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
    }
  }
  .navRight{
    
    display: flex;
    justify-content: flex-end;
    list-style: none;
    
    
    color: #333 (Dark Gray);

  

  }
  .navLeft{
    
    display: flex;
    justify-content: flex-end;
    list-style: none;
    
    
    color: #333 (Dark Gray);
  }

  .container {
    text-align: center;
    background-image: url("https://t3.ftcdn.net/jpg/01/93/08/92/360_F_193089287_FwYGLuCeXT92NMooCoEFBg3ZwT1k4sMA.jpg");
    background-size: cover;   
    background-position: center;  
    background-repeat: no-repeat; 
    width: 100vw;
    height: 100vh; 
    filter: brightness(100%)
}
</style>


<!-- 
<style>
  .navbar {
    /* background-color: rgb(42, 139, 70); */
    /* padding-left: 20px;
    padding-right: 20px; */
    box-shadow: 0 5px 3px lightgray;
    display: flex;
    list-style: none;
    margin: 0px;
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
</style> -->
