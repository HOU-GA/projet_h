const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

const connectDB = require('./config/connectDB');
connectDB();

// Test route
app.get("/", (req,res) => {
    res.status(200).json("ceci un test");
});

// Routes
app.use('/api/user', require('./routes/auth.route'));
app.use('/api/job', require('./routes/job.route')); // Nouvelle route pour les jobs
//middlewar qui prend en charge les routes de ladmin
app.use('/api/admin', require('./routes/admin.route'));
//app.use('/api/admin', require('./routes/admin.route.js'))

const PORT = process.env.PORT || 3000;

app.listen(PORT, (err) => 
err
? console.log(err)
: console.log(`the server is running on : http://localhost:${PORT}`));