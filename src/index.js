let nomePlayer = "Nocvit"
let xp = 8703
let rank = ""

if (xp <1000){
    rank = "Ferro";
} else if (xp <=2000){
    rank = "Bronze";
} else if ( xp <=3000){
    rank = "Prata";    
} else if (xp <=4000){
    rank = "Ouro";
} else if (xp <=5000){
    rank = "Platina";
} else if (xp <=6000){
    rank = "Diamante";
} else if (xp <=8000){
    rank = "Ascendente";
} else if (xp <=10000){
    rank = "Imortal";
} else {
    rank = "Radiante";
}

console.log("O Player de nome " + nomePlayer + " está patenteado ao " + rank);



