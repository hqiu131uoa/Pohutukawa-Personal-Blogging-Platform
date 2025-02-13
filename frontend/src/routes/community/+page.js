
import { USER_URL } from "$lib/js/api-urls.js";

export async function load({ fetch }) {
    const res = await fetch(`${USER_URL}`);
    const data = await res.json();
    return {
      users: data.success ? data.users : []
    };
  }