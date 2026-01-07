const loveBtn = document.getElementById("loveBtn");
const musicBtn = document.getElementById("musicBtn");
const message = document.getElementById("message");
const image = document.getElementById("messageImage");
const music = document.getElementById("bgMusic");

loveBtn.addEventListener("click", () => {
  message.innerHTML =
    "You are our heart, our home, and our forever hero. We are so grateful for you. We love you endlessly, Mummy 💐💖Thank you for being our safe place, our guide, and our greatest blessing. Have a blessed birthday ahead! Lovely Mummy with her Daughters 👩🏻‍🦰👩🏻‍🦱👩🏻‍🦱👩🏻‍🦱";
});

loveBtn.addEventListener("click", () => {
  message.style.display = "block";
  image.style.display = "block";
});

musicBtn.addEventListener("click", () => {
  music.play();
});
