<script>
  import AvatarSelector from "$lib/components/AvatarSelector.svelte";
  import { current_user, isLogged } from "$lib/js/stores.js";
  import { USER_URL } from "$lib/js/api-urls.js";
  import { goto } from "$app/navigation";
  import { invalidateAll } from "$app/navigation";


  // 当前正在编辑的字段（例如 "firstName"、"avatar" 等）
  let editingField = null;
  // 用来临时保存修改后的数据（以普通对象存放，后面会转换成 FormData）
  let newValues = {};
  let firstNameV = "";
  let lastNameV = "";
  let dobV = "";
  let descriptionV = "";
  let userNameV = "";
  let avatarV = "";
  let errorMessage = "";
  let successMessage = "";

  let deletePassword = "";
  let deleteError = "";
  let deleteSuccess = "";

  // 通过 $ 语法自动订阅 store 的值
  $: user = $current_user;
  $: isLoggedIn = $isLogged;
  // 若用户没有头像，则使用默认头像（展示用）
  $: currentAvatar = user.avatarUrl || "/default-avatar.png";

  // 进入编辑状态时，将当前字段的值复制到对应局部变量中
  function startEditing(field) {
    editingField = field;
    if (field === "firstName") {
      firstNameV = user.firstName;
    } else if (field === "lastName") {
      lastNameV = user.lastName;
    } else if (field === "dob") {
      dobV = user.dob;
    } else if (field === "description") {
      descriptionV = user.description;
    } else if (field === "userName") {
      userNameV = user.username;
    }
    // 对于头像，无需复制，直接等待 AvatarSelector 传入新值
  }

  // 头像选择组件返回选中的头像（可能是 File 对象或 URL 字符串）
  function handleAvatarSelected(event) {
    avatarV = event.detail.avatar;
  }

  // 保存修改时，将新值与原始值对比，打包为 FormData 格式，再发送给后端
  function saveChanges() {
    if (editingField === "firstName" && firstNameV !== user.firstName) {
      newValues.firstName = firstNameV;
    }
    if (editingField === "lastName" && lastNameV !== user.lastName) {
      newValues.lastName = lastNameV;
    }
    if (editingField === "dob" && dobV !== user.dob) {
      newValues.dob = dobV;
    }
    if (editingField === "description" && descriptionV !== user.description) {
      newValues.description = descriptionV;
    }
    if (editingField === "userName" && userNameV !== user.username) {
      newValues.username = userNameV;
    }
    // 针对头像的处理
    if (editingField === "avatar" && avatarV && avatarV !== user.avatarUrl) {
      if (avatarV instanceof File) {
        newValues.avatar = avatarV;
      } else if (typeof avatarV === "string") {
        newValues.avatarUrl = avatarV;
      }
    }
    // 如果用户没有进行头像编辑，则补充当前用户的头像 URL
    if (!("avatar" in newValues) && !("avatarUrl" in newValues)) {
      newValues.avatarUrl = user.avatarUrl || "/images/uploads/icon-default.png";
    }

    if (Object.keys(newValues).length > 0) {
      const formData = new FormData();
      for (const key in newValues) {
        formData.append(key, newValues[key]);
      }
      fetch(`${USER_URL}/${user.id}`, {
        method: "PATCH",
        body: formData,
        credentials: "include",
      }).then(response => {
        if (response.ok) {
          successMessage = "Profile updated successfully!";
          errorMessage = "";
          setTimeout(() => goto("/about", { replaceState: true }), 1000);
        } else {
          errorMessage = "Failed to update profile.";
          successMessage = "";
        }
      }).catch(err => {
        errorMessage = "Error during update.";
        successMessage = "";
      });

      // 同步更新前端 store
      current_user.update(u => ({ ...u, ...newValues }));
      successMessage = "Profile updated successfully!";
      errorMessage = "";
    } else {
      errorMessage = "No changes detected.";
      successMessage = "";
    }

    newValues = {};
    editingField = null;
  }

  // 删除账户功能：重新输入密码后发送 DELETE 请求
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
        body: JSON.stringify({ password: deletePassword })
      });
      if (response.ok) {
        deleteSuccess = "Account deleted successfully.";
        // 跳转到首页或登录页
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
      <!-- 头像部分 -->
      <div class="avatar-section">
        {#if editingField === "avatar"}
          <AvatarSelector on:avatarSelected={handleAvatarSelected} />
          <p class="hint">Choose or upload a new avatar</p>
        {:else}
          <img
            src={currentAvatar}
            alt="Profile Avatar"
            class="avatar"
            on:click={() => startEditing("avatar")}
          />
        {/if}
      </div>

      <!-- First Name -->
      <div class="profile-field">
        <label>First Name</label>
        {#if editingField === "firstName"}
          <input type="text" bind:value={firstNameV} placeholder="First Name" />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("firstName")}>
            {user.firstName}
          </button>
        {/if}
      </div>

      <!-- Last Name -->
      <div class="profile-field">
        <label>Last Name</label>
        {#if editingField === "lastName"}
          <input type="text" bind:value={lastNameV} placeholder="Last Name" />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("lastName")}>
            {user.lastName}
          </button>
        {/if}
      </div>

      <!-- Date of Birth -->
      <div class="profile-field">
        <label>Date of Birth</label>
        {#if editingField === "dob"}
          <input type="date" bind:value={dobV} />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("dob")}>
            {user.dob}
          </button>
        {/if}
      </div>

      <!-- Description -->
      <div class="profile-field">
        <label>Description</label>
        {#if editingField === "description"}
          <textarea bind:value={descriptionV} placeholder="Description"></textarea>
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("description")}>
            {user.description}
          </button>
        {/if}
      </div>

      <!-- Username -->
      <div class="profile-field">
        <label>Username</label>
        {#if editingField === "userName"}
          <input type="text" bind:value={userNameV} placeholder="Username" />
        {:else}
          <button type="button" class="field-value" on:click={() => startEditing("userName")}>
            {user.username}
          </button>
        {/if}
      </div>
    </div>
    <button class="submit-button" on:click={saveChanges}>
      Save Changes
    </button>
    {#if successMessage}
      <p class="successMessage">{successMessage}</p>
    {/if}
    {#if errorMessage}
      <p class="errorMessage">{errorMessage}</p>
    {/if}
    <div class="delete-account">
      <h2>Delete Account</h2>
      <p>Please re-enter your password to confirm deletion.</p>
      <input type="password" bind:value={deletePassword} placeholder="Enter your password" />
      <button class="delete-button" on:click={deleteAccount}>Delete Account</button>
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

  /* 头像部分 */
  .avatar-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
  }

  .avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid #ddd;
    cursor: pointer;
  }

  .hint {
    font-size: 0.85rem;
    color: #777;
    margin-top: 5px;
  }

  /* 各字段样式 */
  .profile-field {
    text-align: left;
  }

  .profile-field label {
    display: block;
    font-size: 0.9rem;
    color: #555;
    margin-bottom: 5px;
  }

  /* 用 button 替换 div.field-value，并重置默认按钮样式 */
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
  
  .delete-success {
    color: green;
    margin-top: 10px;
  }
  
  .delete-error {
    color: red;
    margin-top: 10px;
  }
</style>
