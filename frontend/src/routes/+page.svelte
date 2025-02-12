<script>
  $: isLoggedIn = data.isLoggedIn; 
  export let data;
  $: user = data.user;
  // console.log(user)
</script>

<svelte:head>
  <title>Home</title>
</svelte:head>

<h1>Pōhutukawa Perspectives</h1>


{#if isLoggedIn === false}
 <p>Hi there! Please login to see your personalized homepage.</p>

 <div> 
 <h3> Spiritual meaning of the pohutukawa </h3>
<p> The pohutukawa tree is a New Zealand icon with
deep spiritual meaning for Māori, connecting the
beginning and ending of human life.</p>
<p> In Māori mythology, the red flowers represent
the blood of the warrior Tawhaki, a spirit ancestor
who showed the way from earth to heaven but
fell and died in doing so. </p>
<p> The gnarled pohutukawa at Cape Reinga,
the northernmost tip of New Zealand, is known
as “the place of leaping” from where the spirits
of Māori journey to their traditional homeland
of Hawaiki.</p>
</div>

 {:else}
 <p>Welcome: {data.user.firstName} {data.user.lastName}</p>


 {/if}


<style>
div{
text-align: left;
width: 300px;
        padding: 20px;
        background-color: transparent;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        text-align: center;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);

}


</style>
