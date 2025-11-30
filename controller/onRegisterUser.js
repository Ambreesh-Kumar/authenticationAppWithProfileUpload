import mongoose from "mongoose";
import { uploadToCloudinary } from "../cloudinary/cloudinaryUpload.js";
import { User } from "../models/registerDb.js";

const onRegisterUser = async (req, res) => {
  const file = req.file;
  const { name, email, password } = req.body;
  const uploadRes = await uploadToCloudinary(file.buffer);
  const addUserData = {
    name,
    email,
    password,
    profilePic: uploadRes.secure_url,
    public_id: uploadRes.public_id,
    fileName: file.originalname,
  };

  if (uploadRes) {
    const addUserDataToDb = await User.create(addUserData);
    res.redirect("/");
  }
};

export default onRegisterUser;
