<script>
  import { USER_URL } from "$lib/js/api-urls.js";
  import { onMount } from "svelte";
  // import { debounce } from "lodash";
  import { goto } from "$app/navigation";
  import AvatarSelector from "../../lib/components/AvatarSelector.svelte";
  import { AVATAR_URL } from "$lib/js/api-urls.js";

  import pkg from "lodash";
  const { debounce } = pkg;

  // to create variables

  let usernameV = "";
  let isAvailable = null;
  let message = "";
  let isLoading = false;

  let passwordV = "";
  let repeatedPasswordV = "";
  let firstName = "";
  let lastName = "";
  let selectedYear = "";
  let selectedMonth = "";
  let selectedDay = "";
  let formattedBirthdate = "";
  let description = "";
  let avatar = null;

  let errorMessage = "";
  let successMessage = "";
  let showAvatarSelector = false; 

function toggleAvatarSelector() {
  showAvatarSelector = !showAvatarSelector;
}
  

  $: passwordsMatchV = passwordV === repeatedPasswordV;

  // real-time userName check function

  const checkUsername = async () => {
  if (!usernameV.trim()) {
    isAvailable = null;
    message = "";
    return;
  }

  isLoading = true;
  try {
    const url = `${USER_URL}/check-username?username=${encodeURIComponent(usernameV)}`;
    console.log("Fetching URL:", url);

    const response = await fetch(url);

    console.log("Raw response status:", response.status);
    console.log("Raw response headers:", [...response.headers.entries()]);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // 直接调用 response.json() 获取解析后的对象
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
  const debouncedCheck = debounce(() => {
    checkUsername();
  }, 300);

  // work on the year-month-day dropdowns and formatted result
  const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i); // Last 100 years
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  function getDaysInMonth(year, month) {
    if (!year || !month) return [];
    return Array.from({ length: new Date(year, month, 0).getDate() }, (_, i) => i + 1);
  }

  // Reactive: Update days whenever year or month changes
  $: days = getDaysInMonth(selectedYear, selectedMonth);

  // Ensures MM/DD format with leading zeros
  $: formattedBirthdate =
    selectedYear && selectedMonth && selectedDay
      ? `${selectedYear}-${String(selectedMonth).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`
      : "";

  // what would happen if we press the submit button
  function handleSubmit(event) {
    event.preventDefault();

    errorMessage = ""; // Reset error message
    successMessage = "";

    const isPasswordValid = passwordV.length >= 6;
    const isRepeatedPasswordValid = passwordsMatchV && repeatedPasswordV.length > 0;

    if (isPasswordValid && isRepeatedPasswordValid) {
      handleSending();
    } else {
      errorMessage = "Information not completed yet. Please try again!";
    }
  }

  //If we begin to send register data to the backend
  async function handleSending() {
    const formData = new FormData();

    formData.append("username", usernameV);
    formData.append("password", passwordV);
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("dob", formattedBirthdate);
    formData.append("description", description);

    if (avatar instanceof File) {
      formData.append("avatar", avatar);
    } else if (typeof avatar === "string") {
      formData.append("avatarUrl", avatar);
    }

    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    try {
      const response = await fetch(`${USER_URL}/register`, {
        method: "POST",
        credentials: "include",
        body: formData
      });

      // to get token from response
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server error. Please try again later.");
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Signup failed. Please try again.");
        // data.message ||
      }
      successMessage = "Signup successfully! Redirecting...";
      setTimeout(() => goto("/login", { replaceState: true }), 2000);
      // Redirect after 2 seconds
    } catch (error) {
      errorMessage = error.message; // Set error message next to button
    }
  }

  function handleAvatarSelected(event) {
    avatar = event.detail.avatar;
    console.log("Selected Avatar:", avatar);
  }
</script>

<svelte:head>
  <title>Sign up</title>
</svelte:head>

<h1>Sign up</h1>
<div class ="contents">
  <form>
    <label for="input-firstname">First Name:</label>
    <input
      id="input-firstname"
      type="text"
      placeholder="First Name"
      name="firstName"
      required
      bind:value={firstName}
    />

    <label for="input-lastname">Last Name:</label>
    <input
      id="input-lastname"
      type="text"
      placeholder="Last Name"
      name="lastName"
      required
      bind:value={lastName}
    />
    <p class="dob-label">Date of Birth:</p>
    <label for="year">Year:</label>
    <select id="year" bind:value={selectedYear}>
      <option value="">Year</option>
      {#each years as year}
        <option value={year}>{year}</option>
      {/each}
    </select>

    <label for="month">Month:</label>
    <select id="month" bind:value={selectedMonth}>
      <option value="">Month</option>
      {#each months as month}
        <option value={month}>{month}</option>
      {/each}
    </select>

    <label for="day">Day:</label>
    <select id="day" bind:value={selectedDay} disabled={!selectedYear || !selectedMonth}>
      <option value="">Day</option>
      {#each days as day}
        <option value={day}>{day}</option>
      {/each}
    </select>

    <label for="description">Self-Description:</label>
    <textarea
      id="description"
      bind:value={description}
      required
      placeholder="About yourself (at least 10 characters)"
    ></textarea>

    <label for="input-username">Username:</label>
    <input
      id="input-username"
      type="text"
      placeholder="username"
      name="username"
      required
      autocomplete="username"
      bind:value={usernameV}
      on:input={debouncedCheck}
    />
    {#if isLoading}
      <p class="waitingMessage">Checking username...</p>
    {:else if isAvailable === true}
      <p class="successMessage">{message}</p>
    {:else if isAvailable === false}
      <p class="errorMessage">{message}</p>
    {/if}
    <br />

    <label for="input-password">Password:</label>
    <input
      id="input-password"
      type="password"
      name="password"
      required
      autocomplete="new-password"
      bind:value={passwordV}
    />
    {#if passwordV.length <= 5 && passwordV.length > 0}
      <span class="errorMessage">Your password must be at least six characters long</span>
    {/if}
    <label for="repeat-password">Repeat password:</label>
    <input
      id="repeat-password"
      type="password"
      name="repeatPassword"
      required
      autocomplete="new-password"
      bind:value={repeatedPasswordV}
    />
    {#if passwordsMatchV == false && repeatedPasswordV.length > 0}
      <span class="errorMessage">Passwords must match!</span>
    {/if}

    <label for="placeholder"></label>
    <!-- 使用一个按钮来切换 AvatarSelector 的显示 -->
    <button type="button" on:click={toggleAvatarSelector}>
      {#if showAvatarSelector}
        Hide avatar selector
      {:else}
      <img
      class="avatar-button"
      src={ avatar ? avatar : `${AVATAR_URL}/icon-default.png` }
      alt="avatar">select your avator here: 
      {/if}
    </button>
    {#if showAvatarSelector}
      <AvatarSelector on:avatarSelected={handleAvatarSelected} />
    {/if}


    <button on:click={handleSubmit}>Submit</button>
    <span class="errorMessage">{errorMessage}</span>
  </form>
</div>
<p class="successMessage">{successMessage}</p>

<style>
  div {
    display: flex;
    
  }

  form {
    display: grid;
    grid-template-columns: auto auto auto;
    gap: 1rem;
  }

  label {
    text-align: right;
    grid-column: 1 / 2;
  }

  input {
    grid-column: 2 / 3;
  }

  .avatar-button{
    width:25px;
    margin-right: 30px;
    border-radius: 50%;  /* 使图片变成圆形 */
    object-fit: cover; 
  
  }

  .errorMessage {
    color: red;
    font-style: italic;
    grid-column: 3 / 4;
    font-size: 0.7rem;
    align-self: center;
    margin-left: -0.8rem;
  }

  .successMessage {
    color: green;
    align-self: center;
  }

  .waitingMessage {
    color: blue;
    align-self: center;
  }

  button {
    grid-column: 1 / 3;
  }
  .contents{
    display: flex;
    flex-direction: column;  
    justify-content: center;
    align-items: center;  

    text-align: center; 
  }
  
  .dob-label {
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-align: left;
  grid-column: 1 / span 3; /* if you want it to span all columns in your grid layout */
}
  
</style>
