const express = require("express");
const db = require("./Config/db");
const config = require("./Config/config");
const userRoutes = require("./Routes/userRoutes");
const app = express();

const port = config.PORT;


app.use(express.json());

// Connect to the database
db.connect();

app.use("/api/v1/user", userRoutes); 


// ✅ Test route
app.get("/", (req, res) => {
  res.send("User API is running...");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});