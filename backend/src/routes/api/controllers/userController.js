import {getUserWithUserID,getUserWithUsername,createUser,updateUserData,deleteUserAccount,getAllUsers} from "../../../data/users-dao.js";
import {verifyPassword,hashPassword} from "../../../data/password-utils.js";
import { createUserJWT } from "../../../data/utils/jwt-utils.js";

export const adminLogin = async (req, res) => {
  try {
    const user = await getUserWithUsername(req.body.username);
    if (!user) {
      return res.status(404).json({ message: `There is no user with the name of ${req.body.username}!` });
    }
    
    // 额外检查：确保登录用户为管理员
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

export const getAllUsersController = async (req, res) => {
  try {
    const users = await getAllUsers();
    return res.json({ success: true, users });
  } catch (error) {
    console.error("Error retrieving all users:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};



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
      
      // 设置禁止缓存，确保响应不被缓存
      res.set('Cache-Control', 'no-store');
      console.log("Sending response:", result);
      return res.json(result);
  } catch (error) {
      console.error("Error checking username:", error);
      return res.status(500).json({ error: "Internal Server Error" });
  }
};




export const register = async(req,res) =>{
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
          ...req.body,avatarUrl
        }
        console.log("Final avatarUrl:", avatarUrl); 
        const response = await createUser(userData);    

        return res.json({message: `Congragulations, successfully create the account! User id is${response.lastID}.`})
        } catch (error) {
        console.error(error);
    return res.status(500).json({ message: 'Registration failed' });
  }
};

export const login = async(req,res) =>{
    try{
    const user = await getUserWithUsername(req.body.username);
    if (!user){
        return res.status(404).json({ message: `There is no user with the name of${req.body.username}!` })
    }
    const userId = user.id; 
    const result =await verifyPassword(user.passwordHash,req.body.password);

    if(result){
        return res.cookie(
            'authToken',
            createUserJWT(userId),
            {expires: new Date(Date.now() +  24 * 60 * 60 * 1000),
              path: "/",
              httpOnly:true}).json({userId});

    }else {
        return res.status(404).json({ message: "The password is invalid!" })

    }

    }catch (err) {
        console.error("Login errors:", err);
        return res.status(500).json({ message: "internal server error" });
    }
    

};

export const logout = (req,res) =>{
    console.log("Logout route hit");
    return res.cookie('authToken','',{expires:new Date(0)}).status(200).json({ message: "Logout successful" });

};

export const getUserInfo = async (req,res) =>{
    if(!req.params.id){
        return res.json({ message: "User for this id doesn't exeit!"}) }
    else{
        const user = await getUserWithUserID(req.params.id);
        return res.json(user);

    }
}

// export const handleCookieObject = async (req,res) =>{
//     return res.json(req.user);

// }


export const updateUser = async(req,res) =>{
    const user = req.user;
    console.log("user is :",user);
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
      }
    else{
        const response = updateUserData(data);
        return res.json({message: `Congragulations, successfully update the information!`})

    }
  } catch (error) {  console.error(error);
    return res.status(500).json({ message: 'Registration failed' });}


};

// 确保路径正确

export const deleteUserAccountController = async (req, res) => {
  // 从认证中间件获取 token 验证通过的用户信息
  const user = req.user;
  const request_id = parseInt(req.params.id);

  if (!user) {
    return res.status(401).json({ message: "User not authenticated." });
  }
  
  // 如果当前用户不是管理员，则确保只能删除自己的账户；
  // 如果是管理员，则允许删除任意用户（绕过 id 检查）。
  if (!user.isAdmin && user.id !== request_id) {
    return res.status(403).json({ message: 'Forbidden! You cannot delete another user.' });
  }

  // 非管理员必须提供密码进行验证，管理员则绕过密码验证
  if (!user.isAdmin) {
    const { password } = req.body;
    console.log("sdasdada",req.body)
    if (!password) {
      return res.status(400).json({ message: "Password is required to delete the account." });
    }

    try {
      // 使用 argon2 验证密码（注意：user.password 应为数据库中存储的哈希）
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
    // 密码验证通过或管理员绕过验证后，调用 DAO 方法删除用户记录
    await deleteUserAccount(request_id);
    return res.cookie('authToken', '', { expires: new Date(0) })
    .json({ message: "Account deleted successfully." });
    } catch (error) {
    console.error("Error deleting account:", error);
    return res.status(500).json({ message: error.message });
  }
};


