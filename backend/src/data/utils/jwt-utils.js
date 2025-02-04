import jwt from "jsonwebtoken";

export function getUserIdFromJWT(token) {
    // Decode token; will throw an error if the token is invalid or expired.
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    if (!decoded.userId) throw `JWT is valid but did not contain a userId`;
    return decoded.userId;
  }


  export function createUserJWT(userId, expiresIn = "24h") {
    return jwt.sign({ userId }, process.env.JWT_KEY, { expiresIn });
  }
  