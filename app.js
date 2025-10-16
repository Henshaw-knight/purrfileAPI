const axios = require('axios');
const cors = require('cors');
const express = require('express');
const rateLimit = require('express-rate-limit');

const app = express();
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (req, res, next, options) => {
        return res.status(options.statusCode).json({
        status: 'error',
        message: 'Too many requests, please try again later.',
        });
    },
});

app.use(cors());
app.use(limiter);


const catFactsUrl = 'https://catfact.ninja/fact';


app.get('/me', async (req, res) => {
    try {
        const UTCTime = new Date().toISOString()
        const response = await axios.get(catFactsUrl);
        const data = response.data;
        res.status(200).json({
            "status": "success",
            "user": {
                "email": "josephhensh2000@gmail.com",
                "name": "Henshaw Joseph Essien",
                "stack": "Node.js/Express"
            },
            "timestamp": UTCTime,
            "fact": data.fact

        })
    } catch (err) {
        res.status(500).json({
            "status": "error",
            "message": "Failed to fetch data successfully"
        })
    }

})

const PORT = process.env.PORT || 5000;

app.listen(PORT, (err) => {
    if (err) {
        console.error('Application error: ', err);
    }
    console.log(`Server running on port ${PORT}`);
});