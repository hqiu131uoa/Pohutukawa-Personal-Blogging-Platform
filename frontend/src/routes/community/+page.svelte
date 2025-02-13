<script>
    export let data;
    const { users } = data;
  
    import { goto } from '$app/navigation';
    function goToUserArticles(userId) {
    goto(`/community/${userId}`);
  }
  </script>
  
  <svelte:head>
    <title>Community</title>
  </svelte:head>
  
  <h1>Community</h1>
  <div class="user-list">
    {#each users as user}
      <div class="user-card" on:click={() => goToUserArticles(user.id)}>
        <img
          class="avatar"
          src={user.avatarUrl || '/default-avatar.png'}
          alt="Avatar of {user.username}"
        />
        <div class="username">{user.username}</div>
        <div class="article-count">Articles: {user.article_count}</div>
        <div class="description">{user.description}</div>
      </div>
    {/each}
  </div>
  
  <style>
    .user-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      padding: 1rem;
    }
  
    .user-card {
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 1rem;
      text-align: center;
      cursor: pointer;
      transition: box-shadow 0.2s;
    }
  
    .user-card:hover {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }
  
    .avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 0.5rem;
    }
  
    .username {
      font-size: 1.2rem;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }
  
    .article-count {
      font-size: 0.9rem;
      color: #555;
      margin-bottom: 0.5rem;
    }
  
    .description {
      font-size: 0.9rem;
      color: #777;
    }
  </style>