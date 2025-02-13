<script>
  import AvatarSelector from "$lib/components/AvatarSelector.svelte";
  import { current_user, isLogged } from "$lib/js/stores.js";
  import { USER_URL } from "$lib/js/api-urls.js";
  import { goto } from "$app/navigation";
  import { invalidateAll } from "$app/navigation";
  import pkg from "lodash";
  const { debounce } = pkg;

  let editingField = null;
  let newValues = {};

  let firstNameV = "";
  let lastNameV = "";
  let dobV = "";
  let descriptionV = "";
  let userNameV = $current_user.username;
  let avatarV = "";

  let errorMessage = "";
  let successMessage = "";

  let deletePassword = "";
  let deleteError = "";
  let deleteSuccess = "";
  // 新增状态变量，用于控制删除模块的显示
  let showDeleteConfirm = false;

  let isAvailable = null;
  let message = "";
  let isLoading = false;

  let current_userName = $current_user.username;

  $: user = $current_user;
  $: isLoggedIn = $isLogged;

  $: currentAvatar = avatarV || user.avatarUrl || "/default-avatar.png";

  const checkUsername = async () => {
    if (!userNameV.trim()) {
      isAvailable = null;
      message = "";
      return;
    }

    isLoading = true;
    try {
      const url = `${USER_URL}/check-username?username=${encodeURIComponent(userNameV)}`;
      console.log("Fetching URL:", url);

      const response = await fetch(url);

      console.log("Raw response status:", response.status);
      console.log("Raw response headers:", [...response.headers.entries()]);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Parsed JSON:", result);

      isAvailable = result.available;
      message = result.message;
    } catch (err) {
      console.error("Error checking username:", err);
      message = "Error checking username.";
    } finally {
      isLoading = false;
    }
  };
  // Debounce username check to reduce API calls
  const debouncedCheck = debounce(() => {
    checkUsername();
  }, 300);

  function storeCurrentEdit() {
    if (editingField === "firstName") {
      if (firstNameV !== user.firstName) {
        newValues.firstName = firstNameV;
      } else {
        delete newValues.firstName;
      }
    } else if (editingField === "lastName") {
      if (lastNameV !== user.lastName) {
        newValues.lastName = lastNameV;
      } else {
        delete newValues.lastName;
      }
    } else if (editingField === "dob") {
      if (dobV !== user.dob) {
        newValues.dob = dobV;
      } else {
        delete newValues.dob;
      }
    } else if (editingField === "description") {
      if (descriptionV !== user.description) {
        newValues.description = descriptionV;
      } else {
        delete newValues.description;
      }
    } else if (editingField === "userName") {
      if (userNameV !== user.username) {
        newValues.username = userNameV;
      } else {
        delete newValues.username;
      }
    } else if (editingField === "avatar") {
      if (avatarV && avatarV !== user.avatarUrl) {
        if (avatarV instanceof File) {
          newValues.avatar = avatarV;
          delete newValues.avatarUrl;
        } else if (typeof avatarV === "string") {
          newValues.avatarUrl = avatarV;
          delete newValues.avatar;
        }
      } else {
        delete newValues.avatar;
        delete newValues.avatarUrl;
      }
    }
  }

  function startEditing(field) {
    if (editingField) {
      storeCurrentEdit();
    }
    editingField = field;
    if (field === "firstName") {
      firstNameV = newValues.firstName !== undefined ? newValues.firstName : user.firstName;
    } else if (field === "lastName") {
      lastNameV = newValues.lastName !== undefined ? newValues.lastName : user.lastName;
    } else if (field === "dob") {
      dobV = newValues.dob !== undefined ? newValues.dob : user.dob;
    } else if (field === "description") {
      descriptionV = newValues.description !== undefined ? newValues.description : user.description;
    } else if (field === "userName") {
      userNameV = newValues.username !== undefined ? newValues.username : user.username;
    } else if (field === "avatar") {
      avatarV = newValues.avatar || newValues.avatarUrl || user.avatarUrl;
    }
  }

  function handleAvatarSelected(event) {
    avatarV = event.detail.avatar;
  }

  function saveChanges() {
    if (editingField) {
      storeCurrentEdit();
      editingField = null;
    }

    if (Object.keys(newValues).length === 0) {
      errorMessage = "No changes detected.";
      successMessage = "";
      return;
    }

    if (!("avatar" in newValues) && !("avatarUrl" in newValues)) {
      newValues.avatarUrl = user.avatarUrl || "/images/uploads/icon-default.png";
    }

    const formData = new FormData();
    for (const key in newValues) {
      formData.append(key, newValues[key]);
    }
    fetch(`${USER_URL}/${user.id}`, {
      method: "PATCH",
      body: formData,
      credentials: "include",
    })
      .then((response) => {
        if (response.ok) {
          successMessage = "Profile updated successfully!";
          errorMessage = "";
          setTimeout(() => goto("/about", { replaceState: true }), 1000);
        } else {
          errorMessage = "Failed to update profile.";
          successMessage = "";
        }
      })
      .catch((err) => {
        errorMessage = "Error during update.";
        successMessage = "";
      });

    // syn update the store
    current_user.update((u) => ({ ...u, ...newValues }));
    newValues = {};
  }

  // delete the account
  async function deleteAccount() {
    deleteError = "";
    deleteSuccess = "";
    if (!deletePassword) {
      deleteError = "Please enter your password.";
      return;
    }
    try {
      const response = await fetch(`${USER_URL}/${user.id}`, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: deletePassword }),
      });
      if (response.ok) {
        deleteSuccess = "Account deleted successfully.";
        setTimeout(() => goto(`/`), 1000);
        isLogged.set(false);
        invalidateAll();
      } else {
        const data = await response.json();
        deleteError = data.message || "Failed to delete account.";
      }
    } catch (err) {
      deleteError = "Error deleting account.";
    }
  }

  $: pendingValues = (() => {
    let vals = { ...newValues };
    if (editingField === "firstName" && firstNameV !== user.firstName) {
      vals.firstName = firstNameV;
    } else if (editingField === "lastName" && lastNameV !== user.lastName) {
      vals.lastName = lastNameV;
    } else if (editingField === "dob" && dobV !== user.dob) {
      vals.dob = dobV;
    } else if (editingField === "description" && descriptionV !== user.description) {
      vals.description = descriptionV;
    } else if (editingField === "userName" && userNameV !== user.username) {
      vals.username = userNameV;
    } else if (editingField === "avatar" && avatarV && avatarV !== user.avatarUrl) {
      if (avatarV instanceof File) {
        vals.avatar = avatarV;
        delete vals.avatarUrl;
      } else if (typeof avatarV === "string") {
        vals.avatarUrl = avatarV;
        delete vals.avatar;
      }
    }
    return vals;
  })();
</script>

<svelte:head>
  <title>Edit Profile</title>
</svelte:head>

<div class="container">
  <h1>Edit Profile</h1>
  {#if !isLoggedIn}
    <p>Please log in to edit your profile.</p>
  {:else}
    <div class="profile-container">
      <!-- avatar -->
      <div class="avatar-section">
        {#if editingField === "avatar"}
          <AvatarSelector on:avatarSelected={handleAvatarSelected} />
          <p class="hint">Choose or upload a new avatar</p>
        {:else}
          <button type="button" class="avatar-button" on:click={() => startEditing("avatar")} aria-label="Edit avatar">
            <img
              src={currentAvatar}
              alt="Profile Avatar"
              class="avatar"
            />
          </button>
        {/if}
      </div>

      <!-- First Name -->
      <div class="profile-field">
        <label for="firstNameInput">First Name</label>
        {#if editingField === "firstName"}
          <input id="firstNameInput" type="text" bind:value={firstNameV} placeholder="First Name" />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("firstName")}>
            {newValues.firstName || user.firstName}
          </button>
        {/if}
      </div>

      <!-- Last Name -->
      <div class="profile-field">
        <label for="lastNameInput">Last Name</label>
        {#if editingField === "lastName"}
          <input id="lastNameInput" type="text" bind:value={lastNameV} placeholder="Last Name" />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("lastName")}>
            {newValues.lastName || user.lastName}
          </button>
        {/if}
      </div>

      <!-- Date of Birth -->
      <div class="profile-field">
        <label for="dobInput">Date of Birth</label>
        {#if editingField === "dob"}
          <input id="dobInput" type="date" bind:value={dobV} />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("dob")}>
            {newValues.dob || user.dob}
          </button>
        {/if}
      </div>

      <!-- Description -->
      <div class="profile-field">
        <label for="descriptionInput">Description</label>
        {#if editingField === "description"}
          <textarea id="descriptionInput" bind:value={descriptionV} placeholder="Description"></textarea>
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("description")}>
            {newValues.description || user.description}
          </button>
        {/if}
      </div>

      <!-- Username -->
      <div class="profile-field">
        <label for="userNameInput">Username</label>
        {#if editingField === "userName"}
          <input id="userNameInput" on:input={debouncedCheck} type="text" bind:value={userNameV} placeholder="Username" />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("userName")}>
            {newValues.username || user.username}
          </button>
        {/if}

        {#if isLoading}
          <p class="waitingMessage">Checking username...</p>
        {:else if isAvailable === true}
          <p class="successMessage">{message}</p>
        {:else if isAvailable === false}
          <p class="errorMessage">{message}</p>
        {/if}
      </div>
    </div>
    <button class="submit-button" disabled={current_userName !== userNameV ? !isAvailable : false} on:click={saveChanges}>
      Save Changes
    </button>
    {#if successMessage}
      <p class="successMessage">{successMessage}</p>
    {/if}
    {#if errorMessage}
      <p class="errorMessage">{errorMessage}</p>
    {/if}
    <div class="delete-account">
      {#if !showDeleteConfirm}
        <button class="delete-button" on:click={() => showDeleteConfirm = true}>Delete Account</button>
      {:else}
        <h2>Delete Account</h2>
        <p>Please re-enter your password to confirm deletion.</p>
        <label for="deletePasswordInput">Password</label>
        <input id="deletePasswordInput" type="password" bind:value={deletePassword} placeholder="Enter your password" />
        <button class="delete-button" on:click={deleteAccount}>Confirm Delete</button>
        <button class="cancel-button" on:click={() => { showDeleteConfirm = false; deletePassword = ""; }}>Cancel</button>
      {/if}
      {#if deleteSuccess}
        <p class="delete-success">{deleteSuccess}</p>
      {/if}
      {#if deleteError}
        <p class="delete-error">{deleteError}</p>
      {/if}
    </div>
  {/if}
</div>

<style>
  .container {
    max-width: 600px;
    margin: 80px auto;
    padding: 40px;
    background: #fff;
    border: 1px solid #ddd;
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  
  h1 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
    font-weight: 700;
  }

  .profile-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: stretch;
    margin-bottom: 20px;
  }

  .avatar-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
  }

  .avatar-button {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
  }

  .avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid #ddd;
  }

  .hint {
    font-size: 0.85rem;
    color: #777;
    margin-top: 5px;
  }

  .profile-field {
    text-align: left;
  }

  .profile-field label {
    display: block;
    font-size: 0.9rem;
    color: #555;
    margin-bottom: 5px;
  }

  .field-value {
    width: 100%;
    padding: 10px;
    background: #f6f6f6;
    border: 1px solid transparent;
    border-radius: 4px;
    cursor: pointer;
    text-align: left;
    font-size: 1rem;
    color: #555;
  }
  
  .field-value:focus {
    outline: none;
    border-color: #ccc;
  }
  
  input[type="text"],
  input[type="date"],
  textarea {
    width: 100%;
    padding: 10px;
    font-size: 1rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  textarea {
    resize: vertical;
    min-height: 80px;
  }

  .submit-button {
    background: #000;
    color: #fff;
    border: none;
    padding: 12px 20px;
    font-size: 1rem;
    cursor: pointer;
    border-radius: 4px;
    transition: background 0.3s;
  }
  
  .submit-button:hover {
    background: #333;
  }
  
  .successMessage {
    color: green;
    margin-top: 10px;
  }
  
  .errorMessage {
    color: red;
    margin-top: 10px;
  }

  .delete-account {
    margin-top: 40px;
    padding-top: 20px;
    border-top: 1px solid #ddd;
    text-align: left;
  }
  
  .delete-account h2 {
    font-size: 1.2rem;
    margin: 0 0 10px 0;
  }
  
  .delete-account p {
    font-size: 0.9rem;
    color: #555;
  }
  
  .delete-button {
    background: #c00;
    color: #fff;
    border: none;
    padding: 8px 16px;
    font-size: 0.9rem;
    cursor: pointer;
    border-radius: 4px;
    transition: background 0.3s;
    margin-top: 10px;
  }
  
  .delete-button:hover {
    background: #a00;
  }
  
  .cancel-button {
    background: #999;
    color: #fff;
    border: none;
    padding: 8px 16px;
    font-size: 0.9rem;
    cursor: pointer;
    border-radius: 4px;
    transition: background 0.3s;
    margin-top: 10px;
    margin-left: 10px;
  }
  
  .cancel-button:hover {
    background: #777;
  }
  
  .delete-success {
    color: green;
    margin-top: 10px;
  }
  
  .delete-error {
    color: red;
    margin-top: 10px;
  }
</style>
