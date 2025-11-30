import mongoose from "mongoose";

const connectStr =
  "mongodb+srv://kambreesh0_db_user:1imC34V8i8lpFwAX@cluster0.okntfda.mongodb.net/authentication_app";

const onConnectDb = async () => {
  await mongoose
    .connect(connectStr)
    .then(() => console.log(`Mongodb connected ..!`))
    .catch((error) => console.log(error.message));
};

export default onConnectDb;
