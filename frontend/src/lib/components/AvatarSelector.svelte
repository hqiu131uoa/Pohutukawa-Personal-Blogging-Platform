<script>
    import { createEventDispatcher } from 'svelte';
    import { AVATAR_URL } from "$lib/js/api-urls.js";
  
    const dispatcher = createEventDispatcher();
  
    const predefinedAvatars = [
      `${AVATAR_URL}/icon-default.png`,
      `${AVATAR_URL}/icon-linkedin.png`,
      `${AVATAR_URL}/icon-tiktok.png`,
    ];
  
    let selectedAvatar = predefinedAvatars[0];
    let customAvatar = null;
  
    const selectAvatar = (avatar) => {
      selectedAvatar = avatar;
      dispatcher('avatarSelected', { avatar: selectedAvatar });
    };
  
    const uploadCustomAvatar = (event) => {
      const file = event.target.files[0];
      if (file) {
        customAvatar = URL.createObjectURL(file);
        selectedAvatar = file;
        dispatcher('avatarSelected', { avatar: file });
      }
    };
  </script>
  

  
  <div>
    <div class="avatar-container">
      {#each predefinedAvatars as avatar (avatar)}
        <button
          type="button"
          class="avatar-button {selectedAvatar === avatar ? 'selected' : ''}"
          on:click={() => selectAvatar(avatar)}
        >
          <img src={avatar} alt="Avatar" class="avatar" />
        </button>
      {/each}
  
      <label class="avatar-button">
        <input
          type="file"
          accept="image/*"
          on:change={uploadCustomAvatar}
          style="display: none"
        />
        <img
          src={customAvatar || '/icons/upload-icon.png'}
          alt="Upload Avatar"
          class="avatar"
        />
      </label>
    </div>
  
    {#if customAvatar}
      <div class="upload-container">
        <p class="custom-avatar">Custom Avatar Preview:</p>
        <img src={customAvatar} alt="Custom Avatar" class="avatar" />
      </div>
    {/if}
  </div>


  

  <style>
    .avatar-container {
      display: flex;
      gap: 10px;
      align-items: center;
      justify-content: center;
      margin-bottom: 10px;
    }
  
    .avatar-button {
      border: none;
      background: transparent;
      padding: 0;
      cursor: pointer;
      transition: border 0.3s ease;
    }
  
    .avatar-button.selected {
      outline: 2px solid #007bff;
      border-radius: 50%;
    }
  
    .avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
    }
  
    .upload-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  
    .custom-avatar {
      margin-top: 10px;
      font-size: 14px;
      color: #666;
    }
  </style>