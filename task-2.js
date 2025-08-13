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
console.log(onlyCharacter(" ha ck m e 1 @ru.c  n  "))


