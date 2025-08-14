'use strict';

// ############################################# //
// ##### Server Setup for Task Management API #####
// ############################################# //

// Importing packages
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const router = require('./route/task');

require('dotenv').config()

// Initialize Express app
const app = express();
const mongoURI = process.env.MONGO_URI
// Define the port for the server to listen on
const port = process.env.PORT || 3000; // Default port set to 3000

// Middleware setup
// Enable CORS (Cross-Origin Resource Sharing) for all routes
app.use(cors());
// Enable Express to parse JSON formatted request bodies
app.use(express.json());

// MongoDB connection string.
// This string is generated from the inputs provided in the UI.
mongoose.connect(mongoURI)
.then(() => {
    console.log('Connected to MongoDB');
    app.use('/api/tasks',router)
    // Start the Express server only after successfully connecting to MongoDB
    app.listen(port, () => {
        console.log('Task API Server is running on port ' + port);
    });
})
.catch((error) => {
    // Log any errors that occur during the MongoDB connection
    console.error('Error connecting to MongoDB:', error);
});



