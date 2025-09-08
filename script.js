let inp = document.querySelector(".additional")
let butn = document.querySelector(".buttons")

let change = 0

let obj ={
AlbertEinstein :"In the middle of every difficulty lies opportunity.",

TheodoreRoosevelt :"Do what you can, with what you have, where you are." ,

 DalaiLama : "Happiness is not something ready made. It comes from your own actions.",

 JohnLennon :"Life is what happens when you're busy making other plans." ,

 MuhammadAli : "Don't count the days, make the days count.",

 WinstonChurchill : "Success is not final, failure is not fatal: it is the courage to continue that counts." , 

 NormanVaughan : "Dream big and dare to fail.",

 TimNotke : "Hard work beats talent when talent doesn't work hard." ,

 MahatmaGandhi : "The future depends on what you do today." ,

 SamLevenson : "Don't watch the clock; do what it does. Keep going.",
 
 MahatmaGandhi : "Where there is love there is life." ,

WilliamShakespeare : "Love all, trust a few, do wrong to none." ,

AudreyHepburn : "The best thing to hold onto in life is each other." ,

MarkTwain : "Kindness is a language which the deaf can hear and the blind can see." ,

MotherTeresa : "Spread love everywhere you go." ,

 BenjaminFranklin : "An investment in knowledge pays the best interest." ,

 Socrates : "The only true wisdom is in knowing you know nothing.",

 John_D_Rockefeller : "Don't be afraid to give up the good to go for the great." ,

Confucius : "It does not matter how slowly you go as long as you do not stop." ,

 OscarWilde : "Be yourself; everyone else is already taken."

}

let objected = Object.entries(obj)



butn.addEventListener("click",()=>{
   let rans = Math.floor(Math.random()*objected.length) 
   let [author,quote] = objected[rans]
   inp.innerText = ` ( ${author} )\n  ${quote}`
   if(change===0){
    butn.innerText = "Next"
    change = 1
   }
   
})