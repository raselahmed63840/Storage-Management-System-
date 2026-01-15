const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();

// Middleware
app.use(express.json());

// Secret Key (JWT)
const JWT_SECRET = "mysecretkey";

// Temporary in-memory data
let products = [];
let users = [{ id: 1, email: "admin@gmail.com", password: "123456" }];
let idCounter = 1;

// 🔹 API Health Check
app.get("/api", (req, res) => {
  res.json({ message: "API is running" });
});

// ================= LOGIN API =================

// 🔹 POST – LOGIN
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({
    message: "Login successful",
    token,
  });
});

// ================= AUTH MIDDLEWARE =================

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }

    req.user = user;
    next();
  });
}

// ================= PRODUCT APIs =================

// 🔹 POST – Create Product (PROTECTED)
app.post("/api/products", authenticateToken, (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email are required",
    });
  }

  const newProduct = {
    id: idCounter++,
    name,
    email,
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created successfully",
    data: newProduct,
  });
});

// 🔹 GET – Get All Products (PROTECTED)
app.get("/api/products", authenticateToken, (req, res) => {
  res.json(products);
});

// 🔹 GET – Get Product By ID (PROTECTED)
app.get("/api/products/:id", authenticateToken, (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// 🔹 PUT – Update Product (PROTECTED)
app.put("/api/products/:id", authenticateToken, (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (req.body.name) product.name = req.body.name;
  if (req.body.email) product.email = req.body.email;

  res.json({
    message: "Product updated successfully",
    data: product,
  });
});

// 🔹 DELETE – Delete Product (PROTECTED)
app.delete("/api/products/:id", authenticateToken, (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(index, 1);
  res.json({ message: "Product deleted successfully" });
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
