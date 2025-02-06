<script>
  import Navbar from '$lib/components/Navbar.svelte';

  export let data;
</script>

<Navbar {data} />

<div class="container">
  <slot />
</div>

<style>
  .container {
    padding: 20px;
  }
</style>
