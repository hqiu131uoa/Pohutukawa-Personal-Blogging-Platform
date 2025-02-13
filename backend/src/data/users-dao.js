import yup from "yup";
import { getDatabase } from "./database.js";
import { hashPassword, verifyPassword } from "./password-utils.js";

// const db = await getDatabase();

export async function getAllUsers() {
  const db = await getDatabase();
  const query = `SELECT 
    u.id, 
    u.firstName, 
    u.lastName, 
    u.username, 
    u.dob, 
    u.description, 
    u.avatarUrl, 
    u.subscribed_id, 
    u.isAdmin, 
    u.createdAt, 
    COUNT(a.id) AS article_count
    FROM users u
    LEFT JOIN articles a ON u.id = a.user_id
    GROUP BY u.id, u.firstName, u.lastName, u.username, u.dob, 
         u.description, u.avatarUrl, u.subscribed_id, u.isAdmin, u.createdAt;`;
  try {
    // **Retrieve all users from the database**
    const users = await db.all(query);
    return users;
  } catch (error) {
    throw error;
  }
}

// **Set the user registration requirements**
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
  });

export async function createUser(registerData) {
  const db = await getDatabase();
  // **Validate the input data for registration**
  const validatedInput = registerUserSchema.validateSync(registerData, { abortEarly: false, stripUnknown: true });
  const registedUser = { ...validatedInput };
  // **Hash the user's password**
  const passwordHash = await hashPassword(registedUser.password);
  // **Insert the new user into the database**
  const registerRusult = await db.run(
    "INSERT INTO Users(username, firstName, lastName, dob, description, passwordHash, avatarUrl) VALUES(?, ?, ?, ?, ?, ?, ?)",
        registerData.username, // Should be modified by some way.
        registedUser.firstName,
        registedUser.lastName,
        registedUser.dob,
        registedUser.description,
        passwordHash,
        registerData.avatarUrl
      );
  return registerRusult;
}

export async function getUserWithUsername(username) {
    const db = await getDatabase();
    // **Retrieve a user by their username**
    const user = await db.get("SELECT * FROM Users WHERE username = ?", username);
    console.log("Query result for username:", username, "=>", user); 
    return user || null;
}

export async function getUserWithUserID(id) {

  const db = await getDatabase();
  const user = await db.get(
    `SELECT 
      u.*,
      (SELECT COUNT(*) FROM articles a WHERE a.user_id = u.id) AS articleCount,
      (SELECT COUNT(*) FROM likes l WHERE l.article_id IN 
          (SELECT id FROM articles a2 WHERE a2.user_id = u.id)) AS articleLikes,
      (SELECT COUNT(*) FROM comments c WHERE c.article_id IN 
          (SELECT id FROM articles a3 WHERE a3.user_id = u.id)) AS articleComments,
      (SELECT COUNT(*) FROM comments WHERE user_id = u.id) AS userCommentCount,
      (SELECT json_group_array(
          json_object(
            'id', a.id,
            'article_title', a.article_title,
            'created_at', a.created_at,
            'updated_at', a.updated_at,
            'user_name', a.user_name,
            'user_id', a.user_id,
            'content', a.content,
            'cover_url', a.cover_url
          )
        )
       FROM articles a
       WHERE a.user_id = u.id) AS articles
    FROM users u
    WHERE u.id = ?`,
    parseInt(id)
  );
  return {...user,success:true};

}

export async function countUserNumber() {
    const db = await getDatabase();
    // **Count the total number of users**
    const number = await db.get("SELECT COUNT(*) FROM Users");
    return number;
}

export async function updateUserData(updatedUserData) {
    const db = await getDatabase();
    // **Retrieve the current user data by their ID**
    const user = await db.get("SELECT * FROM Users WHERE id = ?", parseInt(updatedUserData.id));

    console.log("userdataidis",updatedUserData.id);
    console.log("userthereis",user);
    console.log("user_password_hash:",user.passwordHash);
    console.log("user description",updatedUserData.description);
    console.log("user avatarurl",updatedUserData.avatarUrl);
  
    // if(!user){
    //   return res.status(404).json({ message: 'User not found' });
    // }

    // **Validate and merge the current user data with the updated data**
    const jointUserData = updateUserSchema.validateSync({ ...user, ...updatedUserData }, { abortEarly: false, stripUnknown: true });
    // **Update the user data in the database**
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
    // **Delete a user account by their ID**
    const result = await db.run(query, [id]);
    return result; 
  } catch (error) {
    throw error;
  }
}



export async function addSubscription(userId, subscribedUserId) {
  const db = await getDatabase();
  
  const query = `SELECT subscribed_id FROM users WHERE id = ?`;
  const user = await db.get(query, userId);
  let subscriptions = [];

  if (user && user.subscribed_id) {
    try {
      subscriptions = JSON.parse(user.subscribed_id);
    } catch (err) {
     
      subscriptions = [];
    }
  }

  
  if (!subscriptions.includes(subscribedUserId)) {
    subscriptions.push(subscribedUserId);
  }

  const updateQuery = `UPDATE users SET subscribed_id = ? WHERE id = ?`;
  await db.run(updateQuery, JSON.stringify(subscriptions), userId);

  return subscriptions;
}



export async function removeSubscription(userId, subscribedUserId) {
  const db = await getDatabase();
  const query = `SELECT subscribed_id FROM users WHERE id = ?`;
  const user = await db.get(query, userId);
  let subscriptions = [];

  if (user && user.subscribed_id) {
    try {
      subscriptions = JSON.parse(user.subscribed_id);
    } catch (err) {
      subscriptions = [];
    }
  }


  subscriptions = subscriptions.filter(id => id !== subscribedUserId);

  
  const updateQuery = `UPDATE users SET subscribed_id = ? WHERE id = ?`;
  await db.run(updateQuery, JSON.stringify(subscriptions), userId);

  return subscriptions;
}




