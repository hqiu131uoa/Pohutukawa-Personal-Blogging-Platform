<script>
  $: isLoggedIn = data.isLoggedIn; 
  export let data;
</script>

<svelte:head>
  <title>Home</title>
</svelte:head>

<h1>Home page</h1>


<!-- These images are stored on our Express server. -->
<!-- <img src={`${PUBLIC_IMAGES_URL}/Dragonite.png`} alt="Dragonite" style="width: 320px" />
$IMAGE

<h2>Messages from server</h2>
{#each data.messages as message (message.id)}
  <MessageView {message} />
{/each} -->


<!-- <h1> Home Page </h1>
<p>This is the homepage.</p> -->
{#if isLoggedIn === false}
 <p>Hi there! Please login to see your personalized homepage.</p>
 {:else}
 <p>first name: {data.user.firstName}</p>
 <p>last name: {data.user.lastName}</p>
 {/if}
