  const batSinal = document.getElementById("batSinal");
  const batAudio = document.getElementById("batAudio");

  batSinal.addEventListener("click", () => {
    batAudio.play();
  });