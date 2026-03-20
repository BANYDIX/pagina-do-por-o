document.addEventListener("DOMContentLoaded", () => {

  const search = document.getElementById("search");
  if (search) {
    search.addEventListener("input", () => {
      const value = search.value.toLowerCase();
      document.querySelectorAll(".card").forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(value)
          ? "block"
          : "none";
      });
    });
  }

  const titulo = document.getElementById("tituloJogo");
  if (titulo) {
    const nome = localStorage.getItem("jogo");
    titulo.innerText = nome;
  }
});

function verJogo(nome) {
  localStorage.setItem("jogo", nome);
  window.location.href = "jogo.html";
}