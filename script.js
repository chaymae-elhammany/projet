const apiUrl = "http://localhost:3000/projets";
const projetsContainer = document.getElementById("projetsContainer");
const ajouterBtn = document.getElementById("ajouterBtn");

function afficherProjets() {
  projetsContainer.innerHTML = "";
  axios.get(apiUrl).then((response) => {
    response.data.forEach((projet) => {
      const projetEl = document.createElement("div");
      projetEl.className = "projet";
      projetEl.innerHTML = `
        <img src="${projet.imageUrl}" alt="${projet.titre}">
        <h3>${projet.titre}</h3>
        <p>${projet.description}</p>
        <button class="delete-btn" onclick="supprimerProjet(${projet.id})">🗑️</button>
      `;
      projetsContainer.appendChild(projetEl);
    });
  });
}

function ajouterProjet() {
  const titre = document.getElementById("titre").value.trim();
  const description = document.getElementById("description").value.trim();
  const imageUrl = document.getElementById("imageUrl").value.trim();

  if (!titre || !description || !imageUrl) return alert("Tous les champs sont obligatoires");

  axios.post(apiUrl, { titre, description, imageUrl }).then(() => {
    afficherProjets();
    document.getElementById("titre").value = "";
    document.getElementById("description").value = "";
    document.getElementById("imageUrl").value = "";
  });
}

function supprimerProjet(id) {
  if (confirm("Voulez-vous vraiment supprimer ce projet ?")) {
    axios.delete(`${apiUrl}/${id}`).then(() => afficherProjets());
  }
}

ajouterBtn.addEventListener("click", ajouterProjet);
afficherProjets();
