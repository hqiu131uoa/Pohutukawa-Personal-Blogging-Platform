import { getUserWithUserID, getUserWithUsername, createUser, updateUserData, deleteUserAccount, getAllUsers,addSubscription, removeSubscription} from "../../../data/users-dao.js";
import { verifyPassword, hashPassword } from "../../../data/password-utils.js";
import { createUserJWT } from "../../../data/utils/jwt-utils.js";

// **Admin login**
export const adminLogin = async (req, res) => {
  try {
    const user = await getUserWithUsername(req.body.username);
    if (!user) {
      return res.status(404).json({ message: `There is no user with the name of ${req.body.username}!` });
    }
    
    // **Additional check: Ensure the user logging in is an admin**
    if (!user.isAdmin) {
      return res.status(403).json({ message: "Not authorized: Admin only." });
    }
    
    const userId = user.id;
    const result = await verifyPassword(user.passwordHash, req.body.password);

    if (result) {
      return res.cookie(
        'authToken',
        createUserJWT(userId),
        {
          expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
          path: "/",
          httpOnly: true
        }
      ).json({ userId });
    } else {
      return res.status(404).json({ message: "The password is invalid!" });
    }
  } catch (err) {
    console.error("Admin login errors:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// **Get all users**
export const getAllUsersController = async (req, res) => {
  try {
    const users = await getAllUsers();
    return res.json({ success: true, users });
  } catch (error) {
    console.error("Error retrieving all users:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// **Check if a username is available**
export const checkName = async (req, res) => {
  try {
      console.log("Received username check request for:", req.query.username);
      const user = await getUserWithUsername(req.query.username);
      console.log("Database result:", user);

      let result;
      if (user) {
          result = { available: false, message: "The username is taken!" };
          console.log("Username is taken.");
      } else {
          result = { available: true, message: "Username is available" };
          console.log("Username is available.");
      }
      
      // **Set no-cache headers to ensure the response is not cached**
      res.set('Cache-Control', 'no-store');
      console.log("Sending response:", result);
      return res.json(result);
  } catch (error) {
      console.error("Error checking username:", error);
      return res.status(500).json({ error: "Internal Server Error" });
  }
};

// **Register a new user**
export const register = async (req, res) => {
    console.log("Received file:", req.file || "No file uploaded"); 
    console.log("Received body:", req.body); 
    try {
        if (!req.file && !req.body.avatarUrl) {
            return res.status(400).json({ message: "No avatar provided" });
        }
        
        const SERVER_URL = "http://localhost:3000";

        let avatarUrl;
        if (req.file) {
            avatarUrl = `${SERVER_URL}/images/uploads/${req.file.filename}`;
        } else {
            avatarUrl = req.body.avatarUrl || `${SERVER_URL}/images/uploads/icon-default.png`;
        }

        const userData = {
          ...req.body, avatarUrl
        }
        console.log("Final avatarUrl:", avatarUrl); 
        const response = await createUser(userData);    

        return res.json({ message: `Congratulations, successfully created the account! User id is ${response.lastID}.` });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Registration failed' });
    }
};

// **User login**
export const login = async (req, res) => {
    try {
    const user = await getUserWithUsername(req.body.username);
    if (!user) {
        return res.status(404).json({ message: `There is no user with the name of ${req.body.username}!` })
    }
    const userId = user.id; 
    const result = await verifyPassword(user.passwordHash, req.body.password);

    if (result) {
        return res.cookie(
            'authToken',
            createUserJWT(userId),
            {
              expires: new Date(Date.now() +  24 * 60 * 60 * 1000),
              path: "/",
              httpOnly: true
            }
        ).json({ userId });
    } else {
        return res.status(404).json({ message: "The password is invalid!" });
    }

    } catch (err) {
        console.error("Login errors:", err);
        return res.status(500).json({ message: "internal server error" });
    }
};

// **User logout**
export const logout = (req, res) => {
    console.log("Logout route hit");
    return res.cookie('authToken', '', { expires: new Date(0) }).status(200).json({ message: "Logout successful" });
};

// **Get user information by ID**
export const getUserInfo = async (req, res) => {
    if (!req.params.id) {
        return res.json({ message: "User for this id doesn't exist!" });
    } else {
        const user = await getUserWithUserID(req.params.id);
        return res.json(user);
    }
}

// **Update user information**
export const updateUser = async (req, res) => {
    const user = req.user;
    console.log("User is:", user);
    const updatedUser = req.body;

    try {
      if (!req.file && !req.body.avatarUrl) {
          return res.status(400).json({ message: "No avatar provided" });
      }
      
      const SERVER_URL = "http://localhost:3000";

      let avatarUrl;
      if (req.file) {
          avatarUrl = `${SERVER_URL}/images/uploads/${req.file.filename}`;
      } else {
          avatarUrl = req.body.avatarUrl || `${SERVER_URL}/images/uploads/icon-default.png`;
      }
     
    

      
    const request_id =parseInt(req.params.id);
    const data ={...updatedUser,id:request_id,avatarUrl};
    console.log("usersuer",data);
    if(!user){
        return res.json({ message: "User for this id doesn't exeit!"})
    }
    else if (req.user.id !== request_id) {

        return res.status(403).json({ message: 'Forbidden!' });
    } else {
        const response = updateUserData(data);
        return res.json({ message: `Congratulations, successfully updated the information!` });
    }

  } catch (error) {  console.error(error);
    return res.status(500).json({ message: 'Registration failed' });}



};

// **Delete user account**
export const deleteUserAccountController = async (req, res) => {
  // **Get authenticated user info from the authentication middleware**
  const user = req.user;
  const request_id = parseInt(req.params.id);

  if (!user) {
    return res.status(401).json({ message: "User not authenticated." });
  }
  
  // **Non-admin users can only delete their own accounts; Admins can delete any user**
  if (!user.isAdmin && user.id !== request_id) {
    return res.status(403).json({ message: 'Forbidden! You cannot delete another user.' });
  }

  // **Non-admins must provide password verification; Admins bypass password verification**
  if (!user.isAdmin) {
    const { password } = req.body;
    console.log("sdasdada",req.body)
    if (!password) {
      return res.status(400).json({ message: "Password is required to delete the account." });
    }

    try {

      // **Verify the password using argon2 (note: user.password should be the hashed password stored in the database)**

      const isValid = await verifyPassword(user.passwordHash, password);

      if (!isValid) {
        return res.status(403).json({ message: "Password is incorrect." });
      }
    } catch (error) {
      console.error("Error verifying password:", error);
      return res.status(500).json({ message: error.message });
    }
  }

  try {
    // **After password verification or admin bypass, delete the user record using the DAO method**
    await deleteUserAccount(request_id);
    return res.cookie('authToken', '', { expires: new Date(0) })
    .json({ message: "Account deleted successfully." });
    } catch (error) {
    console.error("Error deleting account:", error);
    return res.status(500).json({ message: error.message });
  }
};



export const addSubscriptionController = async(req, res)=>{
  const userId = req.params.id;
  const { subscribedUserId } = req.body;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: "You must login to subscribe!" });
  }

  if (!subscribedUserId) {
    return res.status(400).json({ error: "subscribedUserId is required" });
  }

  try {
    const updatedSubscriptions = await addSubscription(userId, subscribedUserId);
    res.status(200).json({
      success: true,
      subscribed_id: updatedSubscriptions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};


export const removeSubscriptionController =async(req, res)=>{
  const userId = req.params.id;
  const { subscribedUserId } = req.body;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: "You must login to unsubscribe!" });
  }

  if (!subscribedUserId) {
    return res.status(400).json({ error: "subscribedUserId is required" });
  }

  try {
    const updatedSubscriptions = await removeSubscription(userId, subscribedUserId);
    res.status(200).json({
      success: true,
      subscribed_id: updatedSubscriptions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
  
}




