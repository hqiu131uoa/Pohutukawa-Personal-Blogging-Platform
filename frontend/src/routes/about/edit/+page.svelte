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
  let deletingField = null;

  let newValues = {};
  let deleteObject = {
    password : ""
  }

  function startEditing(field) {
    editingField = field;
  }

  function startDelteing(field){
    deletingField = field;
    if(field === "void"){
      deleteObject = {
    password : ""
  }
  passwordV = "";
    }
  }

  // enter edition mode
  function saveChanges(field) {
    if (field === "firstName" && firstNameV && firstNameV !== user.firstName) newValues.firstName = firstNameV;
    if (field === "lastName" && lastNameV && lastNameV !== user.lastName) newValues.lastName = lastNameV;
    if (field === "dob" && dobV && dobV !== user.dob) newValues.dob = dobV;
    if (field === "description" && descriptionV && descriptionV !== user.description) {
      newValues.description = descriptionV;
    }
    if (field === "userName" && userNameV && userNameV !== user.username) newValues.username = userNameV;
    if (field === "avatar" && avatarV && avatarV !== user.avatar) newValues.avatar = avatarV;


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
  let avatarV = "";
  let passwordV = "";


  async function submitNewValue() {
    console.log(newValues);
    // debug here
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
// debug up there
    if (!response.ok) {
      errorMessage = "Submit failed. Please try again.";
      return;
    }

    successMessage = "Change successfully! Redirecting...";
    invalidateAll();
    setTimeout(() => goto("/about", { replaceState: true }), 2000);
  }

  // handle the final deletion application
  async function handleDelete() {
    deleteObject.password = passwordV;
    console.log(deleteObject);
    // debug
    if (!passwordV){
      errorMessage = "Error:empty password!"
      return;
    }
    const response = await fetch(`${USER_URL}/${user.id}`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(deleteObject)
    });
    if (response.ok) {
        successMessage="Your account has been deleted successfully.";
        setTimeout(goto("/" ,{ replaceState: true }), 2000); 
        return;
      } else {
        const errorData = await response.json();
        errorMessage = "Failed to delete account"+errorData;
      }
  }

  function handleAvatarSelected(event) {
    avatarV = event.detail.avatar; 
    console.log('Selected Avatar:', avatarV);
  }

  function handleClearing(){
    newValues = {};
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
  <button class="submit-button" on:click={submitNewValue}>Submit</button>
  <button on:click={handleClearing} class="submit-button">Clear all edition</button>

  <br>
  {#if deletingField !== "deleting"}
  <button class="delete-button " on:click={() => startDelteing("deleting")}>Delete my account</button>
  {/if}
  {#if deletingField === "deleting"}
  <button class="delete-button " on:click={() => startDelteing("void")}>Back</button>
  <p>Please type in your password to confirm the deletion:</p>
  <label for="input-password">Password:</label>
  <input
  id="input-password"
  type="password"
  name="password"
  required
  bind:value={passwordV}
/>
<button on:click={handleDelete} class="delete-button">Confirm Account Deletion</button>
  {/if}
  <p class="successMessage">{successMessage}</p>
{/if}
<span class="errorMessage">{errorMessage}</span>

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
  .delete-button {
  background: #dc3545;  
  color: white;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
  border-radius: 5px;
  margin-left: 20px;
  margin-right: 20px;
  margin-top: 20px;
}

.delete-button:hover {
  background: #bd2130;  
}

.submit-button {
  background: #28a745;  
  color: white;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
  border-radius: 5px;
  margin-left: 20px;
  margin-right: 20px;
  margin-top: 20px;
}

.submit-button:hover {
  background: #218838; 
}

.errorMessage {
  color: red;
}

.successMessage {
  color: green;
}
</style>
