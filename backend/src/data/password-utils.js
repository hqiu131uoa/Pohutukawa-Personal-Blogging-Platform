import argon2 from "argon2";

// **Hash a password using argon2**
export async function hashPassword(password) {
    return await argon2.hash(password);
}

// **Verify if the input password matches the hashed password using argon2**
export async function verifyPassword(hashedPassword, inputPassword) {
    return await argon2.verify(hashedPassword, inputPassword);
}
