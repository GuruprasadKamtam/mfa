import { connect } from "mongoose";

const dbConnect = async () => {
  try {
    const mongooseConnection = await connect(process.env.CONNECTION_STRING);
    console.log("database connected",mongooseConnection.connection.host);
    
  } catch (err) {
    console.log("database connection failed", err);
    process.exit(1);
  }
};

export default dbConnect;
