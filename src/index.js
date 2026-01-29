import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); 

import express from "express";
import usersRoutes from "./routes/users.routes.js";

const app = express();

app.use(express.json());
app.use("/users", usersRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
