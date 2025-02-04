// Disable server-side rendering
// export const ssr = false;

import { USER_URL } from "$lib/js/api-urls.js";

/**
 * This load function will load data shared across all pages - the login data.
 *
 * When first loading up this website, we will check if we are logged in or not by fetching from /api/users/me. If we
 * manage to get a 200 OK response, we will store the provided user data. Otherwise, we will set it to undefined.
 */
export async function load({ fetch }) {
  console.log(`${USER_URL}/me`);
  const response = await fetch(`${USER_URL}/me`, {credentials: "include" });
  if (response.status === 401) return { isLoggedIn: false };

  // const text = await response.text();
  // if (!text) {
  //   console.error("Response body is empty");
  //   return { isLoggedIn: false, error: "Empty response" };
  // }

  try {
    return await response.json();
  } catch (error) {
    console.error("JSON parse error:", error);
    return { isLoggedIn: false, error: "Invalid JSON" };
  }
}
