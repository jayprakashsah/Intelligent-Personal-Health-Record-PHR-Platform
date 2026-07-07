const express = require('express');
const axios = require('axios');
const router = express.Router();

// Route: Find nearby hospitals based on GPS coordinates using Google Places API
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng } = req.query;

    // Frontend passes radius in kilometers (e.g., 10, 25, 50)
    // Google Places API requires radius in meters (max 50,000)
    const radiusInKm = parseFloat(req.query.radius) || 5;
    const radiusInMeters = Math.min(Math.round(radiusInKm * 1000), 50000);

    if (!lat || !lng) {
      return res.status(400).json({ message: "Latitude and Longitude are required!" });
    }

    console.log(`🌍 Scanning for hospitals near: ${lat}, ${lng} via Google Places API`);

    const googleApiKey = process.env.GOOGLE_MAPS_API_KEY;

    if (!googleApiKey || googleApiKey.trim() === '') {
      console.warn("Missing GOOGLE_MAPS_API_KEY in .env! Using fallback mock data.");
      return res.status(500).json({ message: "GOOGLE_MAPS_API_KEY is missing in backend .env file. Please add it to fetch actual Google Places data." });
    }

    const googleUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusInMeters}&type=hospital&key=${googleApiKey}`;
    const response = await axios.get(googleUrl);

    if (response.data.status !== "OK" && response.data.status !== "ZERO_RESULTS") {
      throw new Error(`Google API Error: ${response.data.status} - ${response.data.error_message || ''}`);
    }

    // Clean up the raw data into a beautiful, easy-to-use format for our React app
    const hospitals = response.data.results.map(place => {
      return {
        id: place.place_id,
        name: place.name || "Unknown Hospital/Clinic",
        address: place.vicinity || "Address not listed",
        phone: place.formatted_phone_number || "No phone listed",
        emergency: true, // Google nearby search 'hospital' generally handles emergencies
        lat: place.geometry.location.lat,
        lng: place.geometry.location.lng,
        rating: place.rating || null,
        userRatingsTotal: place.user_ratings_total || 0,
        openNow: place.opening_hours ? place.opening_hours.open_now : null,
      };
    });

    res.status(200).json({
      message: "Hospitals located successfully via Google",
      count: hospitals.length,
      data: hospitals
    });

  } catch (error) {
    console.error("Geospatial Error:", error.message);
    res.status(500).json({ message: "Failed to scan nearby area", error: error.message });
  }
});

module.exports = router;