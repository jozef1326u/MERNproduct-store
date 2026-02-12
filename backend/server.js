import express from "express";
import dotenv from "dotenv";
import path from "path";
dotenv.config();

import { connectDB } from "./config/db.js";

import productRoutes from "./routes/product.route.js";

// fixing database conneection
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
const PORT = process.env.PORT || 5001;

const __dirname = path.resolve();

app.use(express.json()); // allows us to accept JSON data in the req.body

app.use("/api/products", productRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend", "dist", "index.html"));
  });
}




connectDB();
// console.log(process.env.MONGO_URI);

app.listen(PORT, () => {
  console.log("Server started at http://localhost:" + PORT);
});
