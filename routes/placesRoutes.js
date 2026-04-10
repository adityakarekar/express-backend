const express = require("express");
const router = express.Router();

const dummyPLaces = [
  {
    id: "p1",
    title: "One of the most beautiful sky scrappers in the world",
    location: {
      lat: 40.7484474,
      lng: -73.9871516,
    },
    address: "20 W 34th St, New York, NY 10001",
    creator: "u1",
  },
];
router.get("/:pid", (req, res, next) => {
  const placeId = req.params.pid;
  const place = dummyPLaces.find((place) => place.id == placeId);
  res.json({ place });
});

router.get("/user/:uid", (req, res, next) => {
  const userId = req.params.uid;
  const place = dummyPLaces.find((place) => place.creator == userId);
  res.json({ place });
});

module.exports = router;
