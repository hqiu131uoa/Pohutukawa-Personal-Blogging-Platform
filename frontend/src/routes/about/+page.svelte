<script>
  $: isLoggedIn = data.isLoggedIn; 
  export let data;
</script>

<svelte:head>
  <title>About Me</title>
</svelte:head>
<h1>About Me</h1>


{#if isLoggedIn === false}
 <p>Hi there! Please login to see your personalized homepage.</p>
 {:else}
 <p>first name: {data.user.firstName}</p>
 <p>last name: {data.user.lastName}</p>
 <p>date of birth: {data.user.dob}</p>
 <p>description: {data.user.description}</p>
 {/if}