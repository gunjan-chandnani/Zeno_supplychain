// 1. ALL IMPORTS AT THE TOP
import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

// Connection imports
import db from "./models/index.mjs";
import { dummy } from "./blockchain/blockchain.conn.mjs";

// Routes imports
import {
  solidity_testing,
  authentication,
  RegisterRouter,
  eth_manufacturer,
  eth_retailer,
  eth_distributor,
  eth_digichambers,
  userView
} from "./routes/index.mjs";

// 2. CONFIGURATION & APP INITIALIZATION
dotenv.config({ silent: process.env.NODE_ENV === 'production' });

// CRITICAL: Initialize 'app' BEFORE using any middleware (app.use)
const app = express();
const PORT = process.env.PORT || 1200;

// 3. MIDDLEWARE SETUP
// Serves your HTML files from the public folder you created
app.use(express.static('public/frontend/ZENO files')); 
// General static folder for assets like CSS, JS, and Images
app.use(express.static("public"));

// Body parsing middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.json({
  type: ['application/json', 'text/plain']
}));

// Setting up view engine
app.set('view engine', 'ejs');

// 4. ESTABLISH CONNECTIONS
// Connect to MongoDB (Ensure your .env has MONGO_URI = 'mongodb://127.0.0.1:27017/zeno')
db.connectDB();

// Connect to Blockchain (Ensure Ganache is running)
const blockchain_conn = await dummy.get();
console.log("Blockchain Connection successful:", blockchain_conn);

// 5. ROUTING
app.use('/', userView);
app.use('/register', RegisterRouter);
app.use('/manufacturer', authentication, eth_manufacturer);
app.use('/retailer', authentication, eth_retailer);
app.use('/distributor', authentication, eth_distributor);
app.use('/digichambers', authentication, eth_digichambers);

// 6. START THE SERVER
app.listen(PORT, (err) => {
  if (err) {
    console.error("Error starting server:", err);
  } else {
    console.log(`Server Running at http://localhost:${PORT}/`);
  }
});