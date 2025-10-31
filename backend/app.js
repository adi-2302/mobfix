const express = require("express");
const mongoose = require("mongoose"); 
const app = express();
const port = 3000;


app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

// Add this to parse JSON
app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello server is running")
})

// Test route that actually CREATES a user
app.get("/test-user", async (req, res) => {
  try {
    const User = require("./models/user");

    const testUser = new User({
      email: "test@example.com",
      password: "test123",
      firstName: "Test",
      lastName: "User"
    });

    const savedUser = await testUser.save();
    console.log("Saved user:", savedUser);

    res.send("User created successfully!");
  } catch (error) {
    console.error("Save failed:", error);
    res.send("Error: " + error.message);
  }
});


// Test route for services
app.get("/test-service", async (req, res) => {
    try {
        const Service = require('./models/services');
        
        const testService = new Service({
            name: "Bike Repair",
            description: "Test service",
            price: 49.99,
            category: "bicycle",
            imageUrl: "/test.jpg",
            duration: 60
        });
        
        await testService.save();
        res.send("Service created successfully!");
    } catch (error) {
        res.send("Error: " + error.message);
    }
});

async function connectDb() {
    await mongoose.connect("mongodb://localhost:27017", {
        dbName: "GearFix",
    })
    console.log("Database connected successfully!");  
}

connectDb().catch((err) => {
    console.error("Database connection failed:", err);
});

app.listen(port, () => {
    console.log("Server running on port", port);
});
