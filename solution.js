// Problem-01 : Train TT's Fine Calculator 

function totalFine( fare ) {
          // You have to write your code here
          if(typeof fare !== "number" || fare <= 0){
            return "Invalid";
          }
          const fine = fare + fare * (20 / 100) + 30;
          return fine;
}

// Problem-02 : Clean & Capitalize Characters

function  onlyCharacter( str ) {
          // You have to write your code here
          let string = "";
          if(typeof str !== "string"){
            return "Invalid";
          }
          for(const st of str){
            if(st === " ")
                continue;
            string = string.concat(st);
          }
          return string.toUpperCase();
}

// Problem-03 : FIFA Best Team Award 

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

// Problem-04: Same Same But Different  

function  isSame(arr1 , arr2 ) {
          // You have to write your code here
        if(Array.isArray(arr1) && Array.isArray(arr2)){
              if(arr1.length === arr2.length){
            for(let i = 0; i <= arr1.length; i++){
                if(arr1[i] === arr2[i])
                    continue;
                else
                    return false;
            }
            return true;
          }
          return false;
        }
        return "Invalid";
}

// Problem-05: Exam Result Report Generator

function resultReport(marks) {
  // You have to write your code here
  let pass = 0;
  let fail = 0;
  let sum = 0;
  if (Array.isArray(marks)) {
    for (const mark of marks) {
      sum += mark;
      if (mark >= 40) pass++;
      else fail++;
    }
    let finalScore;
    if(marks.length === 0)
        finalScore = 0;
    else 
        finalScore = Math.round(sum / marks.length);

    return {
        finalScore,
        pass,
        fail
    };
  }
  return "Invalid";
}
