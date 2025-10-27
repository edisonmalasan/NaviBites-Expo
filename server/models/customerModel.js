import mongoose from "mongoose";
import { User } from "./userModel";

const customerSchema = new mongoose.Schema({
  department: { type: String },
  gender: { type: String, enum: ["male", "female", "other"] },
});

export const Customer =
  mongoose.models.Customer || User.discriminator("customer", customerSchema);
