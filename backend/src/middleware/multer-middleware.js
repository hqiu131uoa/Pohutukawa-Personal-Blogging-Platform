import multer from 'multer';
import path from 'path';



const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images/uploads"); 
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});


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

const upload = multer({
    storage,
    limits: { fileSize: 1 * 3072 * 3072 }, 
    fileFilter,
  });

export default upload;