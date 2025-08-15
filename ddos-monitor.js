const { ChartJSNodeCanvas } = require("chartjs-node-canvas");
const fs = require("fs");
const cron = require("node-cron");
const express = require("express");

async function getDdosData() {
    const res = await fetch(
        "https://api.cloudflare.com/client/v4/radar/attacks/layer3/top/locations/origin?dateRange=1d&limit=20&format=json",
        { headers: { Authorization: "Bearer IvI7UxZr07x6CSllo1YNwFSeevIY8wY4N8_skATb" } }
    );
    const data = await res.json();

    const countries = data.result.top_0.map(c => c.originCountryName);
    const values = data.result.top_0.map(c => parseFloat(c.value));

    const chart = new ChartJSNodeCanvas({ width: 800, height: 600 });
    const config = {
        type: 'bar',
        data: {
            labels: countries,
            datasets: [{
                label: '% of Attacks',
                data: values
            }]
        }
    };

    const image = await chart.renderToBuffer(config);
    fs.writeFileSync("ddos_chart.png", image);
    console.log("📊 Chart saved as ddos_chart.png");
}

getDdosData();

// Schedule every hour
cron.schedule("0 * * * *", () => {
    console.log("Fetching latest attack data...");
    getDdosData();
});

const app = express();
app.get('/ddos', async (req, res) => {
    const resApi = await fetch(
        "https://api.cloudflare.com/client/v4/radar/attacks/layer3/top/locations/origin?dateRange=1d&limit=20&format=json",
        { headers: { Authorization: "Bearer IvI7UxZr07x6CSllo1YNwFSeevIY8wY4N8_skATb" } }
    );
    const data = await resApi.json();
    res.json(data.result.top_0);
});
app.listen(3000, () => console.log("server running on http://localhost:3000"));
