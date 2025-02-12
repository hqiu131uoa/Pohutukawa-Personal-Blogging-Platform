import multer from 'multer';
import path from 'path';

// **Configure the storage settings for multer**
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images/uploads"); // **Set the destination folder for uploaded files**
  },
  filename: (req, file, cb) => {
    // **Generate a unique filename using the current timestamp and a random number**
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// **Filter the uploaded files to allow only JPEG, JPG, and PNG formats**
const fileFilter = (req, file, cb) => {
    console.log("Checking file:", file); 
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
        cb(null, true);
    } else {
        console.log("Blocked file:", file.originalname); 
        cb(new Error("Only JPEG, JPG, or PNG allowed"), false);
    }
};

// **Configure multer with the defined storage, file size limit, and file filter**
const upload = multer({
    storage,
    limits: { fileSize: 1 * 3072 * 3072 }, // **Set the file size limit to 3MB**
    fileFilter,
  });

export default upload;
