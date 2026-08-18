import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  set,
  onValue,
} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-database.js";

// Sua configuração com a URL correta do banco
const firebaseConfig = {
  apiKey: "AIzaSyCFkgHRTq4ElhGkppwZaXXieT_5xSL7SZk",
  authDomain: "projeto-1-b815e.firebaseapp.com",
  databaseURL: "https://projeto-1-b815e-default-rtdb.firebaseio.com",
  projectId: "projeto-1-b815e",
  storageBucket: "projeto-1-b815e.firebasestorage.app",
  messagingSenderId: "342973405578",
  appId: "1:342973405578:web:f62465886fd8847a755073",
  measurementId: "G-107MFVM2KD",
};

// Conectando ao Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
// Criamos um novo nó no banco de dados chamado "pescarias"
const pescariasRef = ref(db, "pescarias");

// Pegando elementos da tela
const nomeInput = document.getElementById("nome");
const peixeInput = document.getElementById("peixe");
const localInput = document.getElementById("local");
const tamanhoInput = document.getElementById("tamanho");
const unidadeSelect = document.getElementById("unidade");
const btnPostar = document.getElementById("btnPostar");
const muralList = document.getElementById("mural");

// Ação de registrar a pescaria
btnPostar.addEventListener("click", async () => {
  const nome = nomeInput.value.trim();
  const peixe = peixeInput.value.trim();
  const local = localInput.value.trim();
  const tamanho = parseFloat(tamanhoInput.value);
  const unidade = unidadeSelect.value;

  // Validação simples
  if (!nome || !peixe || !local || isNaN(tamanho)) {
    alert("Preencha todos os campos corretamente para registrar o troféu!");
    return;
  }

  try {
    const novoPostRef = push(pescariasRef);
    await set(novoPostRef, {
      nome,
      peixe,
      local,
      tamanho,
      unidade,
      timestamp: Date.now(),
    });

    // Limpa o formulário após salvar
    peixeInput.value = "";
    localInput.value = "";
    tamanhoInput.value = "";
  } catch (erro) {
    console.error("Erro no envio:", erro);
    alert("Ocorreu um erro ao conectar com o banco de dados.");
  }
});

// Escutar o banco e desenhar a lista de pescarias na tela
onValue(pescariasRef, (snapshot) => {
  muralList.innerHTML = "";

  if (snapshot.exists()) {
    const dados = snapshot.val();
    const postsArray = Object.values(dados);

    // Ordena para exibir a pescaria mais recente primeiro
    postsArray.sort((a, b) => b.timestamp - a.timestamp);

    postsArray.forEach((post) => {
      const card = document.createElement("div");
      card.className = "card";

      // Monta o layout HTML de cada captura
      card.innerHTML = `
        <div class="card-info">
          <span class="card-nome">Pescador: ${post.nome}</span>
          <span class="card-detalhes">🐟 <strong>${post.peixe}</strong></span>
          <span class="card-local">📍 ${post.local}</span>
        </div>
        <div class="card-tamanho">
          ${post.tamanho} ${post.unidade}
        </div>
      `;
      muralList.appendChild(card);
    });
  } else {
    muralList.innerHTML =
      "<p style='text-align:center; color:#546e7a;'>Nenhuma pescaria registrada ainda. Seja o primeiro a fisgar algo!</p>";
  }
});
