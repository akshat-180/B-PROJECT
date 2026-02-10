require("dotenv").config();
const express = require("express");
const cors = require("cors");

const bfhlRoutes = require("./routes/bfhl");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", bfhlRoutes);

app.listen(process.env.PORT || 3001, () => {
  console.log("Server running");
});
