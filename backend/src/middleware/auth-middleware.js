import { getUserWithUsername } from "../data/users-dao.js";
import { getUsernameFromJWT } from "../utils/jwt-utils.js";

export function requiresAuthentication(req, res, next) {
    // TODO Complete this function
    if (!req.cookies.authToken){
      return res.status(401).json({ message: "Unauthorized: Missing auth token" });
    }
    try{const username = getUsernameFromJWT(req.cookies.authToken);
        const user = getUserWithUsername(username);
        if(!user){
          return res.status(401).json({ message: "There is no user object" });
        }
        if(user){
          req.user = user;
          next();
        }
    }catch(error){
      console.error('Authentication error:', error.message);
      return res.status(401).json({ message: "Authentication failed" });
    }
  }