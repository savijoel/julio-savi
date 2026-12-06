import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Configuration Firebase de JULIO SAVI
const firebaseConfig = {
  apiKey: "AIzaSyAjyTvTIGQfykZoPbIzfBsG0WbShWcKl_Y",
  authDomain: "julio-savi.firebaseapp.com",
  projectId: "julio-savi",
  storageBucket: "julio-savi.firebasestorage.app",
  messagingSenderId: "706908521102",
  appId: "1:706908521102:web:4b5bdb0680139a9b2e3fdf"
};

// Initialisation Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Création de la section Mon compte
const section = document.createElement("section");
section.className = "section";
section.id = "mon-compte";

section.innerHTML = `
  <h2>🔐 Mon compte JULIO SAVI</h2>

  <p>Connecte-toi pour retrouver tes favoris.</p>

  <input
    id="jsEmail"
    type="email"
    placeholder="Adresse e-mail"
    autocomplete="email"
    style="width:100%;padding:12px;margin:8px 0;border:1px solid #ccc;border-radius:8px"
  >

  <input
    id="jsPassword"
    type="password"
    placeholder="Mot de passe"
    autocomplete="current-password"
    style="width:100%;padding:12px;margin:8px 0;border:1px solid #ccc;border-radius:8px"
  >

  <button
    id="jsLogin"
    style="padding:12px;background:#087b3b;color:white;border:0;border-radius:8px;margin:5px"
  >
    Se connecter
  </button>

  <button
    id="jsRegister"
    style="padding:12px;background:#e0f3e6;color:#087b3b;border:0;border-radius:8px;margin:5px"
  >
    Créer un compte
  </button>

  <p id="jsAuthMessage" role="status">
    Chargement du compte...
  </p>

  <button
    id="jsLogout"
    hidden
    style="padding:12px;background:#e0f3e6;color:#087b3b;border:0;border-radius:8px"
  >
    Se déconnecter
  </button>
`;

document.querySelector("main").appendChild(section);

// Récupération des éléments
const emailInput = document.getElementById("jsEmail");
const passwordInput = document.getElementById("jsPassword");
const message = document.getElementById("jsAuthMessage");
const loginButton = document.getElementById("jsLogin");
const registerButton = document.getElementById("jsRegister");
const logoutButton = document.getElementById("jsLogout");

// Afficher un message
function showMessage(text) {
  message.textContent = text;
}

// Connexion
loginButton.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    showMessage("Entre ton e-mail et ton mot de passe.");
    return;
  }

  try {
    showMessage("Connexion en cours...");

    await signInWithEmailAndPassword(auth, email, password);

    showMessage("Connexion réussie !");
  } catch (error) {
    showMessage("Erreur de connexion : " + error.message);
  }
});

// Création de compte
registerButton.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    showMessage("Entre ton e-mail et ton mot de passe.");
    return;
  }

  if (password.length < 6) {
    showMessage("Le mot de passe doit contenir au moins 6 caractères.");
    return;
  }

  try {
    showMessage("Création du compte en cours...");

    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = credential.user;

    // Un nouveau compte est toujours un utilisateur normal.
    // Le rôle administrateur ne peut pas être choisi ici.
    await setDoc(doc(db, "Utilisateurs", user.uid), {
      nom: "",
      email: user.email,
      role: "Utilisateur",
      actif: true,
      date_ajout: serverTimestamp()
    });

    showMessage("Compte créé avec succès !");
  } catch (error) {
    showMessage("Erreur de création : " + error.message);
  }
});

// Déconnexion
logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
    showMessage("Tu es déconnecté.");
  } catch (error) {
    showMessage("Erreur de déconnexion : " + error.message);
  }
});

// Vérification de l'état de connexion
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    logoutButton.hidden = true;
    loginButton.hidden = false;
    registerButton.hidden = false;
    showMessage("Connecte-toi ou crée un compte.");
    return;
  }

  logoutButton.hidden = false;
  loginButton.hidden = true;
  registerButton.hidden = true;

  try {
    const userRef = doc(db, "Utilisateurs", user.uid);
    const userSnapshot = await getDoc(userRef);

    if (userSnapshot.exists()) {
      const profile = userSnapshot.data();

      // Accepte le nom de champ role ou Rôle
      const userRole = profile.role || profile["Rôle"] || "Utilisateur";

      showMessage(
        "Connecté : " + user.email +
        " | Rôle : " + userRole
      );
    } else {
      showMessage(
        "Connecté : " + user.email +
        " | UID utilisé : " + user.uid +
" | Profil Firestore introuvable."
      );
    }
  } catch (error) {
    showMessage(
      "Connecté, mais impossible de lire le profil : " +
      error.message
    );
  }
});
                
