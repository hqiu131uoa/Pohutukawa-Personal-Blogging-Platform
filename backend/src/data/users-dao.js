import yup from "yup";
import { getDatabase} from "./database.js";
import { hashPassword, verifyPassword } from "./password-utils.js";

// const db = await getDatabase();



// set the user register requirments.
const registerUserSchema = yup
  .object({
    firstName: yup.string().min(1).required(),
    lastName: yup.string().min(1).required(),
    dob: yup.string().min(8).optional(),
    password: yup.string().min(5).required(),
    description: yup.string().optional()
  })
  .required();

  // It is a old version to create a user account.

// export async function registerUser(registerData){
//     const validatedInput = registerUserSchema.validateSync(registerData,{ abortEarly: false, stripUnknown: true });
//     const user = getUserWithUsername(registerData.username);
//     if (user) throw `username ${registerData.username} has been registed!`;
//     const registedUser = {...validatedInput};
//     const registerRusult = await db.run(
//         "INSERT INTO Users(userName, firstName, lastName, dob, blurb) VALUES(?, ?, ?, ?, ?)",
//         registedUser.username,
//         registedUser.firstName,
//         registedUser.lastName,
//         registedUser.dob,
//         registedUser.blurb
//     );
//     return registerRusult;

// }



export async function createUser(registerData){
  const db = await getDatabase();
  const validatedInput = registerUserSchema.validateSync(registerData,{ abortEarly: false, stripUnknown: true });
  const registedUser = {...validatedInput};
  const passwordHash = await hashPassword(registedUser.password);
  const registerRusult = await db.run(
    "INSERT INTO Users(username, firstName, lastName, dob, description, passwordHash) VALUES(?, ?, ?, ?, ?, ?)",
        registerData.username, //should be modified by some way.
        registedUser.firstName,
        registedUser.lastName,
        registedUser.dob,
        registedUser.description,
        passwordHash
      );
      return registerRusult;



  

    
}


export async function getUserWithUsername(username){
    const db = await getDatabase();
    const user = await db.get("SELECT * FROM Users WHERE username = ?", username);
    return user;

}

export async function getUserWithUserID(id){
  const db = await getDatabase();
  const user = await db.get("SELECT * FROM Users WHERE id = ?", parseInt(id));
  return user;
}

export async function countUserNumber(){
    const db = await getDatabase();
    const number = await db.get ("SELECT COUNT(*) FROM Users");
    return number;
}

export function getUserWithCredentials(username, password) {
    return users.find((u) => u.username === username && u.password === password);
  }

