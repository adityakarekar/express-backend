const express = require("express");
const app = express();
const placesRoutes = require("./routes/placesRoutes");

const port = 5000;

app.use("/api/places", placesRoutes);

app.listen(port, () => {
  console.log(`app started on port: ${port}`);
});
