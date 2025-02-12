<script>
  import { onMount } from "svelte";
  import { current_user, isLogged } from "$lib/js/stores.js";
  import { USER_URL } from "$lib/js/api-urls.js";

  let userData = null;
  let error = "";

  onMount(async () => {
    if ($isLogged) {
      try {
        const res = await fetch(`${USER_URL}/${$current_user.id}`);
        if (res.ok) {
          userData = await res.json();
        } else {
          error = "Failed to load user information.";
        }
      } catch (err) {
        error = "Error loading user information.";
      }
    }
  });

  $: stats = userData
    ? [
        userData.articleCount || 0,
        userData.articleLikes || 0,
        userData.articleComments || 0,
        userData.userCommentCount || 0,
      ]
    : [];
  $: maxStat = stats.length ? Math.max(...stats) : 1;
  if (maxStat === 0) maxStat = 1;
  $: polylinePoints = stats
    .map((val, i) => {
      const x = (300 / (stats.length - 1)) * i;
      const y = 100 - ((val || 0) / maxStat) * 100;
      return `${x},${y}`;
    })
    .join(" ");
</script>

<svelte:head>
  <title>About Me</title>
</svelte:head>

{#if !$isLogged}
  <p>Hi there! Please login to see your personalized homepage.</p>
{:else}
  {#if error}
    <p>{error}</p>
  {:else if !userData}
    <p>Loading user information...</p>
  {:else}
    <!-- 头部区域 -->
    <header class="user-header">
      <img
        src={userData.avatarUrl || "/default-avatar.png"}
        alt="User Avatar"
        class="user-avatar"
      />
      <div class="header-text">
        <h1 class="username">{userData.username}</h1>
        <p class="about-label">about me</p>
      </div>
    </header>

    <!-- 内容区域：左右两栏 -->
    <div class="info-container">
      <!-- 左栏：个人信息 -->
      <section class="personal-info">
        <h3 class="section-title">Personal Information</h3>
        <p><strong>First Name:</strong> {userData.firstName}</p>
        <p><strong>Last Name:</strong> {userData.lastName}</p>
        <p><strong>Date of Birth:</strong> {userData.dob}</p>
        <p><strong>Description:</strong> {userData.description}</p>
      </section>

      <!-- 右栏：统计部分 -->
      <section class="stats-container">
        <div class="stats-chart">
          <svg width="300" height="100">
            <line x1="0" y1="100" x2="300" y2="100" stroke="#000" stroke-width="0.5" />
            <line x1="0" y1="0" x2="0" y2="100" stroke="#000" stroke-width="0.5" />
            <text x="2" y="10" font-size="8" fill="#000">Max: {maxStat}</text>
            <text x="2" y="95" font-size="8" fill="#000">0</text>
            <polyline points={polylinePoints} fill="none" stroke="#000" stroke-width="0.5" />
            {#each stats as val, i}
              <circle
                cx={(300 / (stats.length - 1)) * i}
                cy={100 - ((val || 0) / maxStat) * 100}
                r="4"
                fill="#000"
              />
            {/each}
          </svg>
        </div>
        <div class="stats-table">
          <table>
            <tr>
              <th>Articles Published</th>
              <td>{userData.articleCount}</td>
            </tr>
            <tr>
              <th>Total Likes</th>
              <td>{userData.articleLikes}</td>
            </tr>
            <tr>
              <th>Article Comments</th>
              <td>{userData.articleComments}</td>
            </tr>
            <tr>
              <th>Your Comments</th>
              <td>{userData.userCommentCount}</td>
            </tr>
          </table>
        </div>
      </section>
    </div>
  {/if}
{/if}

<style>
  :global(body) {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: #f8f8f8;
  }
  .user-header {
    display: flex;
    align-items: center;
    padding: 20px;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
  }
  .user-avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    object-fit: cover;
    margin-right: 15px;
  }
  .header-text {
    text-align: left;
  }
  .username {
    font-size: 2rem;
    margin: 0;
  }
  .about-label {
    font-size: 0.7rem;
    color: #777;
    margin: 0;
  }
  /* 修改 info-container 使之左对齐并拉伸 */
  .info-container {
    display: flex;
    max-width: 900px;
    margin: 0;
    padding: 0;
    align-items: stretch;  /* 拉伸两个子项，使其高度一致 */
  }
  .personal-info {
    flex: 1;
    background: #fff;
    padding: 15px 20px;
    border-radius: 6px 0 0 6px;
    text-align: left;
  }
  .personal-info .section-title {
    font-size: 0.8rem;
    margin-bottom: 10px;
    color: #666;
  }
  .personal-info p {
    font-size: 0.9rem;
    margin: 5px 0;
  }
  .stats-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0;
    border-left: 1px solid rgba(0, 0, 0, 0.2);
    padding-left: 0px;
  }
  .stats-chart {
    background: #fff;
    padding: 15px;
    border-radius: 0 6px 0 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .stats-table {
    background: #fff;
    padding: 15px;
    border-radius: 0 0 6px 6px;
    text-align: left;
  }
  .stats-table table {
    width: 100%;
    border-collapse: collapse;
  }
  .stats-table th,
  .stats-table td {
    padding: 8px;
    border: 1px solid #ddd;
    font-size: 0.9rem;
  }
  svg {
    background: #fff;
  }
</style>
