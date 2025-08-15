const socket = io();
const Globe = window.Globe;

// Create globe
const world = Globe()(document.getElementById("globeViz"))
    .globeImageUrl("//unpkg.com/three-globe/example/img/earth-dark.jpg")
    .backgroundImageUrl("//unpkg.com/three-globe/example/img/night-sky.png")
    .pointsData([])
    .pointAltitude(0.02)
    .pointColor(() => "red");

// Listen for attack data from server
socket.on("attackData", data => {
    const points = data.map(attack => ({
        lat: Math.random() * 180 - 90,
        lng: Math.random() * 360 - 180,
        size: attack.value
    }));
    world.pointsData(points);
});
