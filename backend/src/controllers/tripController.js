import Trip from "../models/Trip.js";

export const createTrip = async (req, res) => {
  try {
    const { destination, budget, duration, interests } = req.body;

    const trip = await Trip.create({
      destination,
      budget,
      duration,
      interests,
    });

    res.status(201).json(trip);

  } catch (error) {
    res.status(500).json({
      message: "Failed to create trip",
    });
  }
};

export const getTrips = async (req, res) => {
  try {

    const trips = await Trip.find();

    res.status(200).json(trips);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch trips",
    });

  }
};