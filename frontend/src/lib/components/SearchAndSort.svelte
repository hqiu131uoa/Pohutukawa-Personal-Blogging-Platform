<script>
  import {createEventDispatcher} from "svelte";
  import {USER_URL} from "$lib/js/api-urls.js";

  export let sortOption = "newest";
  export let onSearch = () => {};
  export let onSortChange = () => {};
  export let onConfirm = () => {};
  

  let showOptions = false;
  export let searchQuery = "";

  const dispatch = createEventDispatcher();

  function handleSearch(event) {
    onSearch(event.target.value);
  }

  function handleSort(event) {
    onSortChange(event.target.value);
  }

  function toggleOptions() {
    showOptions = !showOptions;
  }

  function confirmSearch() {
    dispatch("updateArticles", { search: searchQuery, sort: sortOption });
    onConfirm();
  }
</script>

<div class="search-sort-container">
 
  <button class="sort-button" on:click={toggleOptions}>Search and Sort</button>

  {#if showOptions}
    <div class="search-sort-bar">

      <input 
        type="text" 
        bind:value={searchQuery} 
        on:input={handleSearch} 
        placeholder="🔍 Searching" 
        class="search-input"
      />


      <select bind:value={sortOption} on:change={handleSort} class="sort-select">
        <option value="newest">Latest</option>
        <option value="oldest">Oldest</option>
        <option value="az">A-Z</option>
        <option value="za">Z-A</option>
      </select>

      <button class="confirm-button" on:click={confirmSearch}>Search</button>
    </div>
  {/if}
</div>

<style>
  .search-sort-container {
    width: 250px;
    display: flex;
    flex-direction: column;
    align-items: left; 
  }

  .sort-button {
    padding: 8px 16px;
    font-size: 16px;
    background-color: #cbced1;
    color: rgb(10, 9, 9);
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.3s;
  }

  .sort-button:hover {
    background-color: #9a9b9d;
  }

  .search-sort-bar {
    display: flex;
    flex-direction: column;
    gap: 1px;
    margin-top: 1px;
    padding: 1px;
    background: #f8f9fa;
    border-radius: 8px;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
    align-items: start; 
  }

  .search-input, .sort-select {
    padding: 8px 12px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 6px;
    width: 100%; 
  }

  .confirm-button {
    padding: 10px 16px;
    font-size: 16px;
    background-color: #28a745;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.3s;
    align-self: flex-start; 
  }

  .confirm-button:hover {
    background-color: #218838;
  }
</style>
