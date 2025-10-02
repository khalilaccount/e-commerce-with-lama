import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname } from "path";
import fs from "fs";
import Product from "./models/Product.js";
import User from "./models/Register.js";

const port = 5000;
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Needed for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ✅ MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/e-commerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Ensure upload directory exists
const uploadDir = path.join(__dirname, "upload/images");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Define storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// ✅ Initialize multer with storage
const upload = multer({ storage });

// Serve uploaded images
app.use("/images", express.static(uploadDir));

// Upload route
app.post("/upload", upload.single("product"), (req, res) => {
  res.json({
    success: 1,
    image_url: `http://localhost:${port}/images/${req.file.filename}`,
  });
});

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// Add product
app.post("/addproduct", async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      image_url: req.body.image_url,
      category: req.body.category,
      old_price: req.body.old_price,
      new_price: req.body.new_price,
    });

    await product.save();

    res.json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add product",
    });
  }
});

// Get all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch products" });
  }
});

// Delete product + image
app.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // Delete associated image if exists
    if (product.image_url) {
      const filename = path.basename(product.image_url);
      const filePath = path.join(uploadDir, filename);
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
          console.log(`✅ Deleted image: ${filePath}`);
        } else {
          console.log(`⚠️ Image file does not exist: ${filePath}`);
        }
      } catch (err) {
        console.error("Error deleting image file:", err);
      }
    }

    // Delete product from DB
    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Product and image deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to delete product" });
  }
});

// Update product route
app.put("/products/:id", async (req, res) => {
  try {
    const { name, category, old_price, new_price, image_url } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, category, old_price, new_price, image_url },
      { new: true } // return the updated document
    );

    if (!updatedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to update product" });
  }
});

/* ---------------------------- User Registration / Login --------------------------- */

app.post("/register", async (req, res) => {
  try {
    const { name, email, password, cart } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, error: "Email already exists" });
    }

    // Create new user (no manual hashing needed)
    const user = new User({
      name,
      email,
      password, // plain password, will be hashed by pre("save")
      cartData: cart || {},
    });

    await user.save();

    // Create JWT
    const payload = { user: { id: user._id, email: user.email } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || "secret", {
      expiresIn: "1h",
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error in /register:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

// Start server
app.listen(port, (error) => {
  if (error) {
    console.error("Error starting server:", error);
    return;
  }
  console.log(`Server running on port ${port}`);
});

export default app;
