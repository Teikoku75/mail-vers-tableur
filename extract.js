import fs from "fs";

const mail = fs.readFileSync("mail.txt", "utf-8");

const lignes = mail.split("\n");

const premiereLigne = lignes.find((l) => l.trim().length > 0) || "";
const separateur = premiereLigne.split(";").length > premiereLigne.split(",").length ? ";" : ",";

let csv = "Nom,Produit,Prix\n";
let ignorees = 0;
const rejets = [];
lignes.forEach((ligne) => {
  const colonnes = ligne.split(separateur);
  if (colonnes.length === 3 && colonnes[0].trim() !== "" && colonnes[1].trim() !== "" && colonnes[2].trim() !== "") {
    csv = csv + colonnes[0].trim() + "," + colonnes[1].trim() + "," + colonnes[2].trim() + "\n";
  } else {
    ignorees = ignorees + 1;
    rejets.push(ligne);
  }
});

fs.writeFileSync("commandes.csv", csv);
console.log("Fichier commandes.csv créé !");
console.log(ignorees + " ligne(s) ignorée(s) car incomplète(s).");

fs.writeFileSync("rejets.csv", rejets.join("\n"));
console.log("Fichier rejets.csv créé avec les lignes rejetées.");