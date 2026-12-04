
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Remplace les valeurs ci-dessous par celles de ta console Firebase
const firebaseConfig = {
  apiKey: "REMPLACE_PAR_TA_CLE_API",
  authDomain: "REMPLACE_PAR_TON_AUTH_DOMAIN",
  projectId: "julio-savi",
  storageBucket: "REMPLACE_PAR_TON_STORAGE_BUCKET",
  messagingSenderId: "706908521102",
  appId: "REMPLACE_PAR_TON_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Création de l'espace de connexion
const section = document.createElement("section");
section.className = "section";
section.innerHTML = `
  <h2>🔐 Mon compte JULIO SAVI</h2>
  <input id="email" type="email" placeholder="Adresse e-mail"
    style="width:100%;padding:12px;margin:8px 0">
  <input id="password" type="password" placeholder="Mot de passe"
    style="width:100%;padding:12px;margin:8px 0">
  <button id="login" style="padding:12px;background:#087b3b;color:white;border:0;border-radius:8px">
    Se connecter
  </button>
  <button id="register" style="padding:12px;background:#e0f3e6;color:#087b3b;border:0;border-radius:8px">
    Créer un compte
  </button>
  <p id="authMessage"></p>
  <button id="logout" hidden>Se déconnecter</button>
`;
document.querySelector("main").appendChild(section);

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("authMessage");

document.getElementById("login").onclick = async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value);
    message.textContent = "Connexion réussie !";
  } catch (error) {
    message.textContent = "Erreur : " + error.message;
  }
};

document.getElementById("register").onclick = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value);
    message.textContent = "Compte créé avec succès !";
  } catch (error) {
    message.textContent = "Erreur : " + error.message;
  }
};

document.getElementById("logout").onclick = () => signOut(auth);

onAuthStateChanged(auth, user => {
  const logout = document.getElementById("logout");
  if (user) {
    message.textContent = "Connecté : " + user.email;
    logout.hidden = false;
  } else {
    logout.hidden = true;
  }
});
                                         
