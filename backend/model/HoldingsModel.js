const {model} = require('mongoose');


const {HoldingsSchema} = require('../schemas/HoldingsSchema'); // Import the HoldingsSchema from the schemas directory to define the structure of the holdings data in the MongoDB database

const HoldingsModel =  model('Holdings', HoldingsSchema); // Create a new model for holdings data using the HoldingsSchema

module.exports = {HoldingsModel}; // Export the HoldingsModel so that it can be used in other parts of the application, such as in controllers that interact with the MongoDB database