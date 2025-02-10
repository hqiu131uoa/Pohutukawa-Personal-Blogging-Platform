// Disable server-side rendering
// export const ssr = false;

import { USER_URL } from "$lib/js/api-urls.js";


export async function load({ fetch }) {
  console.log(`${USER_URL}/me`);
  const response = await fetch(`${USER_URL}/me`, {credentials: "include" });
  if (response.status === 401) return { isLoggedIn: false};


  try {
     const user = await response.json();
     return user;
  } catch (error) {
    console.error("JSON parse error:", error);
    return { isLoggedIn: false, error: "Invalid JSON" };
  }
}

