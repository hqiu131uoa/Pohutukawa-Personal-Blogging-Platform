import {VerifyAndCookieMake} from "../../../data/users-dao.js";
import {verifyPassword,hashPassword} from "../../../data/password-utils.js";




export const register = (req,res) =>{

};

export const login = async(req,res) =>{
    try{
    const user = await getUserWithUsername(req.body.username);
    if (!user){
    }
    const userId = user.id; 
    const result =await verifyPassword(user.hashCode,req.body.password);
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

export const getUserInfo = (req,res) =>{
    
}

export const updateUser = (req,res) =>{

};

export const deleteUser = (req,res) =>{

};

