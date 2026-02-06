const input = document.querySelector(".create-post input");
const feed = document.querySelector(".feed");

// Cargar posts guardados
document.addEventListener("DOMContentLoaded", () => {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.forEach(p => crearPost(p.text, p.time));
});

input.addEventListener("keypress", e => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    const time = new Date().toLocaleTimeString();
    crearPost(input.value, time);
    guardarPost(input.value, time);
    input.value = "";
  }
});

function crearPost(texto, hora) {
  const post = document.createElement("div");
  post.className = "card post";
  post.innerHTML = `
    <div class="post-header">
      <img src="https://i.pravatar.cc/40" class="avatar">
      <div>
        <strong>Usuario Fake</strong>
        <small>${hora}</small>
      </div>
    </div>
    <p>${texto}</p>
    <div class="post-buttons">
      <button onclick="like(this)">👍 Me gusta</button>
      <button>💬 Comentar</button>
      <button>↗ Compartir</button>
    </div>
  `;
  feed.prepend(post);
}

function guardarPost(text, time) {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.push({ text, time });
  localStorage.setItem("posts", JSON.stringify(posts));
}

function like(btn) {
  btn.classList.toggle("liked");
}