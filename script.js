//
// MUSIC CONTROL
//

const music = document.getElementById("bgMusic");
const control = document.getElementById("musicControl");

control.addEventListener("click", () => {

    if (music.paused) {

        music.volume = 0.3;

        music.play();

        control.innerText = "⏸";

    } else {

        music.pause();

        control.innerText = "🎧";
    }
});


//
// FLOATING HEARTS & ROSES
//

function createElement(type) {

    const el = document.createElement("div");

    el.classList.add("floating");

    // Random horizontal position
    el.style.left = Math.random() * window.innerWidth + "px";

    // Start below screen
    el.style.top = window.innerHeight + 50 + "px";

    // Random size
    const size = Math.random() * 20 + 20;

    el.style.fontSize = size + "px";

    // Heart or rose
    el.innerHTML = type === "heart" ? "💗" : "🌹";

    // Drift
    const drift = (Math.random() - 0.5) * 2;

    // Pop effect
    el.addEventListener("click", () => {

        el.innerHTML = "✨";

        el.style.transform = "scale(2)";

        setTimeout(() => {
            el.remove();
        }, 300);
    });

    document.body.appendChild(el);

    let posY = window.innerHeight + 50;

    let posX = parseFloat(el.style.left);

    const speed = Math.random() * 1.5 + 0.5;

    function animate() {

        posY -= speed;

        posX += drift;

        el.style.top = posY + "px";

        el.style.left = posX + "px";

        if (posY < -100) {

            el.remove();

        } else {

            requestAnimationFrame(animate);
        }
    }

    animate();
}


// Generate continuously
setInterval(() => {

    createElement(
        Math.random() > 0.5 ? "heart" : "rose"
    );

}, 500);
