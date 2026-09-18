const {model} = require('mongoose');


const {OrdersSchema} = require('../schemas/OrdersSchema'); // Import the HoldingsSchema from the schemas directory to define the structure of the holdings data in the MongoDB database

const OrdersModel =  new model('Orders', OrdersSchema); // Create a new model for orders data using the OrdersSchema

module.exports = {OrdersModel}; // Export the OrdersModel so that it can be used in other parts of the application, such as in controllers that interact with the MongoDB database