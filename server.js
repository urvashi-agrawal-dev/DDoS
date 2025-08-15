const express = require("express");
const fetch = require("node-fetch");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static("public")); // Serve HTML & JS files

async function fetchDdosData() {
    const res = await fetch(
        "https://api.cloudflare.com/client/v4/radar/attacks/layer3/top/locations/origin?dateRange=1d&limit=10&format=json",
        { headers: { Authorization: "Bearer YOUR_TOKEN_HERE" } }
    );
    const data = await res.json();

    // Fake lat/lng for demo (replace with real geo lookup)
    return data.result.top_0.map(c => ({
        startLat: Math.random() * 180 - 90,
        startLng: Math.random() * 360 - 180,
        endLat: Math.random() * 180 - 90,
        endLng: Math.random() * 360 - 180
    }));
}

io.on("connection", (socket) => {
    console.log("Client connected");

    setInterval(async () => {
        const attacks = await fetchDdosData();
        socket.emit("attackData", attacks);
    }, 5000);
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));

