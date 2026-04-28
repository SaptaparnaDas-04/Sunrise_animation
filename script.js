let frame = document.getElementById("frame");
let i = 1;

// Sky colors change
let skyColors = [
    "#000000", // night sky
    "#0a0a2a",
    "#1a1a40",
    "#2c2c54",
    "#3d3d6b",
    "#5a4b81",
    "#7a5c8f",
    "#a86b6b",
    "#d97b5f",
    "#f29e6d",
    "#f7c873",
    "#ffe29a",
    "#87ceeb", // day sky
    "#457e94"
];

setInterval(() => {
    i++;
    if (i > 25) i = 1;
    frame.src = "sunrise" + i + ".png";

    // change sky color
    let colorIndex = Math.floor((i / 25) * skyColors.length);
    document.body.style.background = skyColors[colorIndex];

}, 150);