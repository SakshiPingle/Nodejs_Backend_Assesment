// setup express server
const express = require('express');
const app = express();
// setup dotenv
require('dotenv').config();  
// setup cors
const cors = require('cors');
app.use(cors());

// import db connection
const sequelize =  require('./util/postgres_connection');

// setup body-parser
const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

   

// start server  

sequelize.sync()
.then(() => {
    console.log('Database connected successfully.');
    app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
})
.catch((err) => {
    console.error('Unable to connect to the database:', err);
    console.log('Server failed to start due to database connection error.');
});


