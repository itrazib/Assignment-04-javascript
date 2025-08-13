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
    // const result = {
    //   finalScore: Math.round(sum / marks.length),
    //   pass: pass,
    //   fail: fail,
    // };
    let finalScore;
    if(marks.length === 0)
        finalScore = 0;
    else 
        finalScore = Math.round(sum / marks.length);
      // using ternary
    // finalScore = (marks.length === 0)? 0 : Math.round(sum / marks.length);
    return {
        finalScore,
        pass,
        fail
    };
  }
  return "Invalid";
}

console.log(resultReport([99]));
