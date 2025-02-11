import { PUBLIC_API_BASE_URL } from "$env/static/public";
import { PUBLIC_IMAGES_URL } from "$env/static/public";


export const BASE_URL = PUBLIC_API_BASE_URL;

export const USER_URL = `${BASE_URL}/users`;

export const ARTICLE_URL = `${BASE_URL}/articles`;

export const COMMENT_URL = `${BASE_URL}/comments`;

export const AVATAR_URL = `${PUBLIC_IMAGES_URL}/uploads`;

export const LIKE_URL = `${BASE_URL}/likes`;



// Used for getting / updating info about the currently authenticated user
// export const USER_URL = `${BASE_URL}/users/me`;

// Used for logging in and out
// export const AUTH_URL = `${BASE_URL}/auth`;