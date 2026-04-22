const express = require('express');
const session = require('express-session');
const cookie = require('cookie-parser');
const cors = require('cors');
const config = require('./Configuration/config');
const router = require('./Router/users.router');
const helmet = require('helmet');
const morgan = require('morgan');
const app = express();

app.use(express.json());

app.use(session({
    secret: config.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false , httpOnly: true} 
}));

app.use(cookie(
    {
        secure: false,
        httpOnly: true,
        sameSite: true,
        maxAge: 1000 * 60 * 60 * 24 * 30,
    }
));


app.use(express.urlencoded({ extended: true }));

app.use(helmet());

app.use(morgan('dev'));

app.use(cors(
    {
        origin: ['http://localhost:5173'],
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true,
    }
));

app.listen(config.API_PORT, () => {
    console.log(`Server is running on port:`,parseInt(config.API_PORT, 10));  
});

app.use('/api', router);


