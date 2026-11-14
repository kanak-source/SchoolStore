import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.routes";

const app = express();

const PORT = 5001;

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "SchoolStore API is running",
  });
});

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`SchoolStore server is running on port ${PORT}`);
});