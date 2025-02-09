import { writable } from "svelte/store";

export const selectedArticle = writable(null);
export let current_user = writable(null);
export let isLogged = writable(null);


