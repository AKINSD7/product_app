const mongoose = require("mongoose");
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
    },
    description: {
      type: String,
      required: false,
    },
    createdBy: {
      type: String,
      required: [true, "Product creator is required"],
    },
    instock: {
      type: Boolean,
      default: [true, "Product availability is required"],
    },
  },
  { timestamps: true },
);
module.exports = mongoose.model("Product", productSchema);
