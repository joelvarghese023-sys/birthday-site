document.addEventListener("DOMContentLoaded", function () {

  const btn = document.getElementById("surprise-btn");
  const surprise = document.getElementById("surprise-box");

  // SURPRISE BUTTON (Redirect in same tab)
  btn.addEventListener("click", () => {

    // Optional: show surprise before redirect (remove if not needed)
    surprise.classList.add("show");

    setTimeout(() => {
      window.location.href = "https://digibouquet.vercel.app/bouquet/9d2c0ad4-0432-45b6-9285-03882c24b246"; // 🔁 Replace with your link
    }, 1000); // small delay for effect

  });


  // BIRTHDAY COUNTDOWN
  const targetDate = new Date("2026-03-18T00:00:00").getTime();

  const countdown = setInterval(function () {

    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      clearInterval(countdown);

      document.getElementById("days").innerText = "00";
      document.getElementById("hours").innerText = "00";
      document.getElementById("minutes").innerText = "00";
      document.getElementById("seconds").innerText = "00";

      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

  }, 1000);

});