let panier = JSON.parse(localStorage.getItem("panier")) || [];

function ajouterAuPanier(nom, prix) {
    panier.push({nom, prix});
    localStorage.setItem("panier", JSON.stringify(panier));
    alert("Produit ajouté au panier !");
}

function afficherPanier() {
    const liste = document.getElementById("liste-panier");
    const totalElement = document.getElementById("total");
    if (!liste) return;

    liste.innerHTML = "";
    let total = 0;

    panier.forEach((produit, index) => {
        total += produit.prix;
        liste.innerHTML += `
            <div>
                <p>${produit.nom} - ${produit.prix}$ 
                <button onclick="supprimerProduit(${index})">Supprimer</button></p>
            </div>
        `;
    });

    totalElement.textContent = "Total : " + total + "$";
}

function supprimerProduit(index) {
    panier.splice(index, 1);
    localStorage.setItem("panier", JSON.stringify(panier));
    afficherPanier();
}

document.addEventListener("DOMContentLoaded", afficherPanier);