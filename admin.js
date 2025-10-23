const db = firebase.firestore();
const arvoresContainer = document.getElementById("arvoresContainer");

async function carregarArvores() {
  const snapshot = await db.collection("arvores").get();
  snapshot.forEach(doc => {
    const arvore = doc.data();
    const card = document.createElement("article");
    card.className = "arvore-card";
    card.setAttribute("role", "listitem");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Informações da árvore ${arvore.nome}`);

    card.innerHTML = `
      <img src="${arvore.imagem}" alt="Imagem da árvore ${arvore.nome}" />
      <h3>${arvore.nome}</h3>
      <p>${arvore.descricao}</p>
      <a href="${arvore.qrcode}" target="_blank" rel="noopener" aria-label="Abrir QR Code da árvore ${arvore.nome}">QR Code</a>
    `;
    arvoresContainer.appendChild(card);
  });
}

window.onload = carregarArvores;
