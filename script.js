
// Récupération des éléments HTML
let boiteCouleur=document.getElementById("color-box")
let bouttonChanger=document.getElementById("change-color-btn")

//Fonction de génération aléatoire de couleur
function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

//Ajout d'un écouteur d'évènement au click du bouton
bouttonChanger.addEventListener("click", function() {
boiteCouleur.style.backgroundColor = getRandomColor();
console.log(boiteCouleur)
})