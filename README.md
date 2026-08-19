# extract — nettoyeur de fichiers commandes

Un petit outil qui prend un fichier de commandes en bordel et en sort un CSV propre, prêt pour Excel — plus un fichier séparé des lignes à vérifier.

## Le problème

Tu reçois des commandes en vrac : lignes mal formatées, espaces en trop, séparateurs qui changent, lignes vides ou incomplètes. Les remettre au propre à la main, c'est long et pénible.

Cet outil le fait tout seul, en une commande.

## Avant / après

**Avant** (`mail.txt`) — le fichier brut :

```
Sophie Bernard, 2 jus d'orange, 8€
Lucas Petit,4 sandwichs,20€
  Emma Roux , 1 salade , 9€
Thomas Sans Prix, 1 café
, ,
```

**Après** (`commandes.csv`) — nettoyé, prêt pour Excel :

```
Nom,Produit,Prix
Sophie Bernard,2 jus d'orange,8€
Lucas Petit,4 sandwichs,20€
Emma Roux,1 salade,9€
```

**Et** (`rejets.csv`) — les lignes écartées, à vérifier :

```
Thomas Sans Prix, 1 café
, ,
```

Rien n'est supprimé en silence : les lignes incomplètes ou vides sont mises de côté dans leur propre fichier, pour que tu puisses les corriger si besoin.

## Ce qu'il gère

- Détection automatique du séparateur : virgule `,` ou point-virgule `;`
- Nettoyage des espaces en trop
- Rejet des lignes incomplètes (moins de 3 infos) et des lignes vides
- Écriture des lignes rejetées dans un fichier séparé (`rejets.csv`)
- Compte le nombre de lignes écartées

## Comment ça marche

Écrit en JavaScript (Node.js). Il lit le fichier d'entrée, découpe ligne par ligne, garde uniquement les lignes complètes et non vides, écrit un CSV propre, et met les lignes rejetées dans un second fichier.

```bash
node extract.js
```

## Statut

Outil personnel, en évolution. Prochaine version : accepter n'importe quel nom de fichier en entrée (au lieu de `mail.txt` en dur).
