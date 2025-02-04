import yup from "yup";
import { getDatabase } from "./database.js";
import { hashPassword, verifyPassword } from "./password-utils.js";

const db = await getDatabase();



// set the user register requirments.
const registerUserSchema = yup
  .object({
    firstName: yup.string().min(1).required(),
    lastName: yup.string().min(1).required(),
    dob: yup.string().min(8).optional,
    password: yup.string().min(5).required(),
    blurb: yup.string().optional()
  })
  .required();

export async function registerUser(registerData){
    const validatedInput = registerUserSchema.validateSync(registerData,{ abortEarly: false, stripUnknown: true });
    const user = getUserWithUsername(registerData.username);
    if (user) throw `username ${registerData.username} has been registed!`;
    const registedUser = {...validatedInput};
    const registerRusult = await db.run(
        "INSERT INTO Users(userName, firstName, lastName, dob, blurb) VALUES(?, ?, ?, ?, ?)",
        registedUser.username,
        registedUser.firstName,
        registedUser.lastName,
        registedUser.dob,
        registedUser.blurb
    );
    return registerRusult;

}



export async function createUser(registerData){
    
}

export async function VerifyAndCookieMake(userId,hashedPassword,password){
  const verifiedRusult = verifyPassword(hashedPassword,password);
  if(!verifiedRusult){
  return 

  }else if (verifiedRusult){
    return res.cookie(
      'authToken',
      createUserJWT(userId),
      {expires: new Date(Date.now() +  24 * 60 * 60 * 1000),
        path: "/",
        httpOnly:true}).json({userId});
  }


}

export async function getUserWithUsername(username){
    const user = await db.get("SELECT * FROM Users WHERE username = ?", username);
    return user;

}

export async function countUserNumber(){
    const number = await db.get ("SELECT COUNT(*) FROM Users");
    return number;
}

export function getUserWithCredentials(username, password) {
    return users.find((u) => u.username === username && u.password === password);
  }

