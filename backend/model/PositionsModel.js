const {model} = require('mongoose');


const {PositionsSchema} = require('../schemas/PositionsSchema'); // Import the HoldingsSchema from the schemas directory to define the structure of the holdings data in the MongoDB database

const PositionsModel =  new model('Positions', PositionsSchema); // Create a new model for positions data using the PositionsSchema

module.exports = {PositionsModel}; // Export the PositionsModel so that it can be used in other parts of the application, such as in controllers that interact with the MongoDB database