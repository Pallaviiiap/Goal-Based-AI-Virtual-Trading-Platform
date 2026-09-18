require('dotenv').config(); // Load environment variables from the .env file

const express = require('express'); // Import the express library to create an Express application
const mongoose = require('mongoose'); // Import the mongoose library and connect to the MongoDB database using the connection string from the .env file
const bodyParser = require('body-parser'); // Import the body-parser library to parse incoming request bodies in a middleware before your handlers, available under the req.body property
const cors = require('cors'); // Import the cors library to enable Cross-Origin Resource Sharing (CORS) for the Express application

const {HoldingsModel} = require('./model/HoldingsModel'); // Import the HoldingsModel from the models directory to interact with the holdings data in the MongoDB database  
const {PositionsModel} = require('./model/PositionsModel'); // Import the PositionsModel from the models directory to interact with the positions data in the MongoDB database
const {OrdersModel} = require('./model/OrdersModel'); // Import the OrdersModel from the models directory to interact with the orders data in the MongoDB database

const PORT = process.env.PORT || 3002; // Set the port for the server to listen on, either from the environment variable or default to 3002
const uri = process.env.MONGO_URL; // Get the MongoDB connection string from the environment variables

const app = express();
app.use(cors()); // Enable CORS for the Express application
app.use(bodyParser.json()); // Use body-parser middleware to parse incoming request bodies as JSON

// app.get('/new', (req, res) => {
//     console.log("Starting");
//     res.send("Starting");
//     });
    

// app.get('/addHoldings', async (req, res) => {
//     let tempHoldings = [
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];

//     tempHoldings.forEach((item) => {
//         let newHolding = new HoldingsModel({ // Create a new instance of the HoldingsModel using the HoldingsSchema to define the structure of the holdings data in the MongoDB database
//             name: item.name, // Set the name of the holding to the name property of the item object
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//         });
//         newHolding.save(); // Save the new holding to the MongoDB database
        
//     });
//     res.send('Holdings added to the database'); // Send a response to the client indicating that the holdings have been added to the database
// });


// app.get('/addPositions', async (req, res) => {
//     let tempPositions = [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];
    

//     tempPositions.forEach((item) => {
//         let newPositions = new PositionsModel({ // Create a new instance of the HoldingsModel using the HoldingsSchema to define the structure of the holdings data in the MongoDB database
//             product: item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//             isLoss: item.isLoss,
//         });
//         newPositions.save(); // Save the new positions to the MongoDB database
        
//     });
//     res.send('Positions added to the database'); // Send a response to the client indicating that the positions have been added to the database
// });


// Define a route to retrieve all holdings from the MongoDB database
app.get('/allHoldings', async (req, res) => {
    let allHoldings = await HoldingsModel.find({}); // Retrieve all holdings from the MongoDB database using the HoldingsModel
    res.json(allHoldings);
});

// Define a route to retrieve all positions from the MongoDB database
app.get('/allPositions', async (req, res) => {
    let allPositions = await PositionsModel.find({}); // Retrieve all positions from the MongoDB database using the PositionsModel
    res.json(allPositions);
});

app.post('/newOrder', async (req, res) => {
    let newOrder = new OrdersModel({
        name: req.body.name,
        qty: req.body.qty,
        price: req.body.price,
        mode: req.body.mode,
    });
     newOrder.save();
    res.send('Order placed successfully');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    mongoose.connect(uri);
    console.log('Connected to MongoDB');
});

// mongoose.connect(uri)
//     .then(() => {
//         console.log("Connected to MongoDB");

//         app.listen(PORT, () => {
//             console.log(`Server is running on port ${PORT}`);
//         });
//     })
//     .catch((error) => {
//         console.error("MongoDB connection failed:", error);
//     });