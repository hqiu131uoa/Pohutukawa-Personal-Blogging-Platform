import {getUserWithUserID,getUserWithUsername,createUser} from "../../../data/users-dao.js";
import {verifyPassword,hashPassword} from "../../../data/password-utils.js";
import { createUserJWT } from "../../../data/utils/jwt-utils.js";



export const checkName = async(req,res) =>{
    const user = getUserWithUsername (req.query.username);

    if(user){
        return res.json({message: "The username is taken!"}) ;
    }else{
        return res.json({available: true, message: "Username is available" })
    }
    
}




export const register = async(req,res) =>{
    const response = await createUser(req.body);
    return res.json({message: `Congragulations, successfully create the account! User id is${response.lastID}.`})
};

export const login = async(req,res) =>{
    try{
    const user = await getUserWithUsername(req.body.username);
    if (!user){
        return res.status(404).json({ message: `There is no user with the name of${req.body.username}!` })
    }
    const userId = user.id; 
    console.log("Retrieved user:", user);
    const result =await verifyPassword(user.passwordHash,req.body.password);
    console.log("Password hash:", user.passwordHash);
    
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


export const updateUser = (req,res) =>{

};

export const deleteUser = (req,res) =>{

};

