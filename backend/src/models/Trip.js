import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    destination: {
      type: String,
      required: true,
    },

    budget: {
      type: Number,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    interests: {
      type: [String],
      required: true,
    },
  },

  {
    timestamps: true,
  }
);

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;