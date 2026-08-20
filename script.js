const chat = document.getElementById("chat");

function addMessage(name, text, avatar) {
  const message = document.createElement("div");

  message.className = "message";

  message.innerHTML = `
    <img class="avatar" src="${avatar}">
    <div>
      <div class="name">${name}</div>
      <div>${text}</div>
    </div>
  `;

  chat.appendChild(message);

  setTimeout(() => {
    message.remove();
  }, 10000);
}

addMessage(
  "Nguyễn An",
  "Xin chào mọi người 👋",
  "https://i.pravatar.cc/100?img=12"
);
