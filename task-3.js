function bestTeam(player1, player2) {
  // You have to write your code here
  const count1 = player1.foul + player1.cardY + player1.cardR;
  const count2 = player2.foul + player2.cardY + player2.cardR;
  if (typeof player1 === "object" && typeof player2 === "object") {
    if (count1 > count2) return player2.name;
    else if (count1 === count2) return "Tie";
    else return player1.name;
  }
  return "Invalid";
}
console.log(
  bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, "France")
);
