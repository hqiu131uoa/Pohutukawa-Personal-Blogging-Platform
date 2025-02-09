<script>
  $: isLoggedIn = data.isLoggedIn; 
  export let data;
  $: user = data.user;
  // console.log(user)
</script>

<svelte:head>
  <title>Home</title>
</svelte:head>

<h1>Home page</h1>


{#if isLoggedIn === false}
 <p>Hi there! Please login to see your personalized homepage.</p>
 {:else}
 <p>first name: {data.user.firstName}</p>
 <p>last name: {data.user.lastName}</p>

 {/if}
