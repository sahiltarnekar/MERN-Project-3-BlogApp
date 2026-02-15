const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const port = process.env.PORT || 3000;

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);
var cookieSession = require("cookie-session");
require("./config/db");

app.use(express.json());
app.use(express.urlencoded());
app.use("/uploads", express.static("uploads"));

app.use(
  cookieSession({
    name: "session",
    keys: [process.env.SECRET_KEY],

    // Cookie Options
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  }),
);
app.get("/", (req, res) => {
  res.send("hello world");
});

const userRoute = require("./routes/user.route");
const blogRoute = require("./routes/blog.route");

app.use("/api/user", userRoute);
app.use("/api/blog", blogRoute);

app.listen(port, () =>
  console.log(`server is running on thise port http://localhost:${port}`),
);
