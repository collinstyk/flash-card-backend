const dotenv = require("dotenv");
const cors = require("cors");
const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const authRoutes = require("./src/routes/auth");
const subjectRoutes = require("./src/routes/subject");
const cardRoutes = require("./src/routes/card");

dotenv.config();
const app = express();
app.use(bodyParser.json());

// connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.use(cors());
app.use(morgan("dev"));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/subject", subjectRoutes);
app.use("/api/card", cardRoutes);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
