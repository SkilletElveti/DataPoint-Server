const express = require('express');
const app = express();
const PORT = 3006;

function generateStockMarketData() {
    const NUM_POINTS = 1000;
    const START_PRICE = 100; // Starting stock price
    const VOLATILITY = 1000; // Max jump per step (higher = more jagged)
    const data = [];
    let currentPrice = START_PRICE;
    for (let i = 0; i < NUM_POINTS; i++) {
        const fluctuation = (Math.random() - 0.5) * VOLATILITY;
        currentPrice += fluctuation;
        if (currentPrice < 0) currentPrice = 0;
        data.push(currentPrice);
    }
    return data;
}

app.get('/api/doubles', (req, res) => {
    let dataToSend = generateStockMarketData();
    const responseData = { 
        success: true, 
        count: dataToSend.length,
        values: dataToSend 
    };
    res.status(200).json(responseData);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});