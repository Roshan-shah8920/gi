import express from "express";
import cors from "cors";
import "dotenv/config";

import router from "./routes/user.js";
import productrouter from "./routes/product.js";
import Searchrouter from "./routes/productRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";

import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";

const app = express();
const port = process.env.PORT || 4000;

// ✅ Connect DB & Cloudinary
connectDB();
connectCloudinary();

// ✅ Middleware
app.use(express.json());

// ✅ CORS setup
app.use(cors({
  origin: [
    "https://gi-csb3.onrender.com",
    "https://your-frontend-domain.com",
    "http://localhost:5173"
  ],
  methods: ["GET","POST","PUT","DELETE"],
  credentials: true,
}));



// ✅ API Routes
app.use("/api/auth", router);
app.use("/api/products", productrouter);
app.use("/api/products", Searchrouter);
app.use("/api/adminlogin", adminRoutes);
app.use("/api/cart", cartRoutes);

// ✅ Default route
app.get("/", (req, res) => {
  res.send("API WORKING ✅");
});

// ✅ Start server
app.listen(port, "0.0.0.0", () => {
  console.log(`✅ Server started on port ${port}`);
});
