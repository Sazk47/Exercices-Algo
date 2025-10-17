// la fonction pour calculer la somme des scores supérieurs ou égaux au minimum
function calculateSum(scores, minScore) {
  let sum = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= minScore) {
      sum += scores[i];
    }
  }
  return sum;
}

// la fonction pour trier les utilisateurs par leur total de scores du plus grand au plus petit
function sortUsersByScore(users) {
  return users.sort(function(a, b) {
    return b.totalScore - a.totalScore;
  });
}

// fonction principale c'est d'afficher le nom de l'utilisateur avec la plus grande somme de scores au dessus du minimum
function showTopUser(users, minScore) {
// on crée une liste des utilisateurs avec leur total de scores valide
  let usersWithScores = [];

  for (let i = 0; i < users.length; i++) {
    let user = users[i];
    let totalScore = calculateSum(user.scores, minScore);

    // on ajoute seulement si la somme est plus grande que 0
    if (totalScore > 0) {
      usersWithScores.push({
        name: user.name,
        totalScore: totalScore,
      });
    }
  }

  // on trie la liste par totalScore décroissant
  let sortedUsers = sortUsersByScore(usersWithScores);

  // on récupère le nom du premier utilisateur ou null si y'en a pas
  let topUser = sortedUsers.length > 0 ? sortedUsers[0].name : null;

  console.log("Top user:", topUser);
}

showTopUser(
  [
    { name: "alice", scores: [10, 20, 5, 40] },
    { name: "bob", scores: [5, 5, 5, 5] },
    { name: "charlie", scores: [50, 10, 30] },
  ],
  10
);
