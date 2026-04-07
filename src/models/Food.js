import mongoose from "mongoose";

const FoodSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    image: String,
    category: String,
    restaurant: String,
  },
  { timestamps: true }
);

export default mongoose.models.Food || mongoose.model("Food", FoodSchema);