import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    city: { type: String },
    country: { type: String },
  },
  {
    _id: false,
  },
);
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    middleName: {
      validate: {
        validator: function (value) {
          if (value === "admin") return false;
        },
      },
      message: (prop) => {
        console.log({ prop });
        console.log("Middle Name Cannot be this value: " + prop.name);
      },
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      min: 5000,
      max: 25000,
    },
    gender: {
      type: String,
      enum: {
        values: ["male", "female"],
        message: "Only male or female is allowed!",
      },
      default: "male",
    },
    confirmEmail: {
      type: Date,
    },
    isActive: {
      type: Boolean,
    },
    phone: {
      type: [String],
    },
    address: {
      type: addressSchema,
    },
  },
  {
    strict: false,
    timestamps: true,
    collection: "Users",
    autoIndex: true,
    validateBeforeSave: false, // Disable any validation on the whole schema records
  },
);

export const UserModel =
  mongoose.models.Users || mongoose.model("Users", userSchema);
