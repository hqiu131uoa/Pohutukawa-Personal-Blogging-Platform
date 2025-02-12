import { getUserWithUserID } from "../data/users-dao.js";
import { getUserIdFromJWT } from "../data/utils/jwt-utils.js";

export async function requiresAuthentication(req, res, next) {

    // return res.json(getUserWithUserID(3));
    console.log("Cookies received:", req.cookies);
    
    // **Check if the authToken is present in the cookies**
    if (!req.cookies.authToken) {
      req.user = null;
      return next();
    }
    try {
        // **Decode the userId from the JWT token**
        const userId = getUserIdFromJWT(req.cookies.authToken);
        const user = await getUserWithUserID(userId);
        console.log("Decoded userId from JWT:", userId);
        console.log("User found:", user);
        
        // **Check if the user exists in the database**
        if (!user) {
          return res.status(401).json({ message: "There is no user object in database" });
        }
        if (user) {
          req.user = user;
          return next();
        }
    } catch (error) {
      console.error('Authentication error:', error.message);
      return res.status(401).json({ message: "Authentication failed" });
    }
}
