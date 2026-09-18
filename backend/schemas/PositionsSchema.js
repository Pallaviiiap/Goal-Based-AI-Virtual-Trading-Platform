const {Schema} = require('mongoose'); // Import the Schema class from the mongoose library to define the structure of the holdings data in the MongoDB database

const PositionsSchema = new Schema({
    product: String,
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
    isLoss: Boolean,
}); // Create a new schema for holdings data with an empty structure, which can be expanded later to include fields such as instrument name, quantity, average cost, last traded price, current value, profit/loss, and other relevant information

module.exports = {PositionsSchema}; // Export the PositionsSchema so that it can be used in other parts of the application, such as in models or controllers that interact with the MongoDB database