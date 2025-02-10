<script>
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { USER_URL } from "$lib/js/api-urls.js";
  import AvatarSelector from "../../../lib/components/AvatarSelector.svelte";
  import { current_user,isLogged } from "$lib/js/stores.js";
  import { invalidateAll } from "$app/navigation";

  // export let data;
  // $: user = data.user;
  // $: isLoggedIn = data.isLoggedIn;
  console.log(user);
  $: user = $current_user;
  $: isLoggedIn = $isLogged;

  let editingField = null;

  let newValues = {};

  function startEditing(field) {
    editingField = field;
  }

  // enter edition mode
  function saveChanges(field) {
    if (field === "firstName") newValues.firstName = firstNameV;
    if (field === "lastName") newValues.lastName = lastNameV;
    if (field === "dob") newValues.dob = dobV;
    if (field === "description") newValues.description = descriptionV;
    if (field === "userName") newValues.username = userNameV;

    console.log("Saving changes:", newValues);
    editingField = user.avatarUrl || null; 
  }


  let firstNameV = "";
  let lastNameV = "";
  let dobV = "";
  let descriptionV = "";
  let userNameV = "";
  let errorMessage = "";
  let successMessage = "";
  $: avatar = user.avatarUrl || null;

  async function submitNewValue() {
    console.log(newValues);
    
    if (Object.keys(newValues).length === 0) {
      errorMessage = "No changes made.";
      return;
    }
    const response = await fetch(`${USER_URL}/${user.id}`, {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newValues)
    });
    console.log(`${USER_URL}/${user.id}`);
    console.log(`${$current_user.id}`);

    if (!response.ok) {
      errorMessage = "Submit failed. Please try again.";
      return;
    }

    successMessage = "Change successfully! Redirecting...";
    invalidateAll();
    setTimeout(() => goto("/about", { replaceState: true }), 2000);
  }

  async function handleDelete() {
    const response = await fetch(`${USER_URL}${user.id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
        successMessage="Your account has been deleted successfully.";
        setTimeout(goto("/login" ,{ replaceState: true }), 2000); 
      } else {
        const errorData = await res.json();
        errorMessage = "Failed to delete account: " + errorData.message;
      }
  }

  function handleAvatarSelected(event) {
    avatar = event.detail.avatar; 
    console.log('Selected Avatar:', avatar);
  }
</script>

<svelte:head>
  <title>Edit My Profile</title>
</svelte:head>
<h1>Edit my Profile here</h1>

{#if isLoggedIn === false}
  <p>Hi there! Please login to see your personalized homepage.</p>
{:else}
  <div class="container">
    <div class="profile-field">
      <span>First Name: {user.firstName}</span>
      <div class="edit-container">
        {#if editingField === "firstName"}
          <button class="save-button" on:click={() => saveChanges("firstName")}>Save</button>
          
          <input
            type="text"
            bind:value={firstNameV}
            on:keydown={(e) => e.key === "Enter" && saveChanges("firstName")}
          />
        {:else}
          <button class="edit-button" on:click={() => startEditing("firstName")}>Edit</button>
        {/if}
      </div>
    </div>

    <div class="profile-field">
      <span>First Name: {user.lastName}</span>
      <div class="edit-container">
        {#if editingField === "lastName"}
          <button class="save-button" on:click={() => saveChanges("lastName")}>Save</button>
          <input
            type="text"
            bind:value={lastNameV}
            on:keydown={(e) => e.key === "Enter" && saveChanges("lastName")}
          />
        {:else}
          <button class="edit-button" on:click={() => startEditing("lastName")}>Edit</button>
        {/if}
      </div>
    </div>

    <div class="profile-field">
      <span>Date of Birth: {user.dob}</span>
      <div class="edit-container">
        {#if editingField === "dob"}
          <button class="save-button" on:click={() => saveChanges("dob")}>Save</button>
          <input
            type="date"
            bind:value={dobV}
            on:keydown={(e) => e.key === "Enter" && saveChanges("dob")}
          />
        {:else}
          <button class="edit-button" on:click={() => startEditing("dob")}>Edit</button>
        {/if}
      </div>
    </div>

    <div class="profile-field">
      <span>Description: {user.description}</span>
      <div class="edit-container">
        {#if editingField === "description"}
          <button class="save-button" on:click={() => saveChanges("description")}>Save</button>
          <input
            type="text"
            bind:value={descriptionV}
            on:keydown={(e) => e.key === "Enter" && saveChanges("description")}
          />
        {:else}
          <button class="edit-button" on:click={() => startEditing("description")}>Edit</button>
        {/if}
      </div>
    </div>

    <div class="profile-field">
      <span>User Name: {user.username}</span>
      <div class="edit-container">
        {#if editingField === "userName"}
          <button class="save-button" on:click={() => saveChanges("userName")}>Save</button>
          <input
            type="text"
            bind:value={userNameV}
            on:keydown={(e) => e.key === "Enter" && saveChanges("userName")}
          />
        {:else}
          <button class="edit-button" on:click={() => startEditing("userName")}>Edit</button>
        {/if}
      </div>
    </div>

    <div class="profile-field">
      <div>avatar:<img src={avatar} alt="user_image" class="current-img"></div>
      <div class="edit-container">
        {#if editingField === "avatar"}
          <button class="save-button" on:click={() => saveChanges("avatar")}>Save</button>
          
          <AvatarSelector on:avatarSelected={handleAvatarSelected}/>
        {:else}
          <button class="edit-button" on:click={() => startEditing("avatar")}>Edit</button>
        {/if}
      </div>
    </div>

  </div>

  <button class="submit-button" on:click={submitNewValue}>submit</button>
  <span class="errorMessage">{errorMessage}</span>
  <button class="delete-button" on:click={handleDelete}>Delete my account</button>
  <p class="successMessage">{successMessage}</p>
{/if}

<style>
  .container {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 500px;
  }

  .profile-field {
    display: grid;
    grid-template-columns: auto auto 1fr;
    align-items: center;
    padding: 8px;
    border-bottom: 1px solid #ddd;
    gap: 10px;
  }

  .edit-container {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  input {
    width: 150px;
    padding: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  .edit-button,
  .save-button {
    background: #007bff;
    color: white;
    border: none;
    padding: 5px 10px;
    cursor: pointer;
    border-radius: 5px;
    margin-left: 20px;
    margin-right: 20px;
  }

  .edit-button:hover,
  .save-button:hover {
    background: #0056b3;
  }

  .current-img {
    width: 40px;
    margin-left: 10px;
  }
</style>
