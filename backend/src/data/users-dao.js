import yup from "yup";
import { getDatabase} from "./database.js";
import { hashPassword, verifyPassword } from "./password-utils.js";

// const db = await getDatabase();

export async function getAllUsers() {
  const db = await getDatabase();
  const query = `SELECT id, firstName, lastName, username, dob, description, avatarUrl, isAdmin, createdAt FROM users`;
  try {
    const users = await db.all(query);
    return users;
  } catch (error) {
    throw error;
  }
}

// set the user register requirments.
const registerUserSchema = yup
  .object({
    firstName: yup.string().min(1).required(),
    lastName: yup.string().min(1).required(),
    dob: yup.string().min(8).notRequired(),
    password: yup.string().min(5).required(),
    description: yup.string().notRequired()
  })
  .required();

  const updateUserSchema = yup
    .object({
      firstName: yup.string().min(1).notRequired(),
      lastName: yup.string().min(1).notRequired(),
      dob: yup.string().min(8).notRequired(),
      description: yup.string().notRequired(),
      username: yup.string().min(4).notRequired(),
    })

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
    "INSERT INTO Users(username, firstName, lastName, dob, description, passwordHash, avatarUrl) VALUES(?, ?, ?, ?, ?, ?, ?)",
        registerData.username, //should be modified by some way.
        registedUser.firstName,
        registedUser.lastName,
        registedUser.dob,
        registedUser.description,
        passwordHash,
        registerData.avatarUrl
      );
      return registerRusult;



  

    
}


export async function getUserWithUsername(username){
    const db = await getDatabase();
    const user = await db.get("SELECT * FROM Users WHERE username = ?", username);
    console.log("Query result for username:", username, "=>", user); 
    return user || null;;

}

export async function getUserWithUserID(id) {
  const db = await getDatabase();
  const user = await db.get(
    `SELECT u.*,
      (SELECT COUNT(*) FROM articles a WHERE a.user_id = u.id) AS articleCount,
      (SELECT COUNT(*) FROM likes l WHERE l.article_id IN (SELECT id FROM articles a2 WHERE a2.user_id = u.id)) AS articleLikes,
      (SELECT COUNT(*) FROM comments c WHERE c.article_id IN (SELECT id FROM articles a3 WHERE a3.user_id = u.id)) AS articleComments,
      (SELECT COUNT(*) FROM comments WHERE user_id = u.id) AS userCommentCount
    FROM users u
    WHERE u.id = ?`,
    parseInt(id)
  );
  return user;
}

export async function countUserNumber(){
    const db = await getDatabase();
    const number = await db.get ("SELECT COUNT(*) FROM Users");
    return number;
}

export async function updateUserData(updatedUserData){
    const db = await getDatabase();
    const user = await db.get("SELECT * FROM Users WHERE id = ?", parseInt(updatedUserData.id));
    console.log("userdataidis",updatedUserData.id);
    console.log("userthereis",user);
    console.log("user_password_hash:",user.passwordHash);
    console.log("user description",updatedUserData.description);
    console.log("user avatarurl",updatedUserData.avatarUrl);
    // if(!user){
    //   return res.status(404).json({ message: 'User not found' });
    // }

    const jointUserData = updateUserSchema.validateSync({...user,...updatedUserData},{ abortEarly: false, stripUnknown: true });
    const updateRusult = await db.run(
      `UPDATE Users SET username = ?, firstName = ?, lastName = ?, dob = ?, description = ?, passwordHash = ?, avatarUrl = ? WHERE id = ?`,
          jointUserData.username, //should be modified by some way.
          jointUserData.firstName,
          jointUserData.lastName,
          jointUserData.dob,
          jointUserData.description,
          user.passwordHash,
          updatedUserData.avatarUrl,
          updatedUserData.id
          
        );

    return { message: 'User updated successfully', changes: updateRusult.changes };

}

export async function deleteUserAccount(id) {
  const db = await getDatabase();
  const query = `DELETE FROM users WHERE id = ?`;
  try {
    const result = await db.run(query, [id]);
    return result; 
  } catch (error) {
    throw error;
  }
}