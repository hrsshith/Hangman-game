let word = words[Math.floor(Math.random()*words.length)];
let display = Array(word.length).fill("_");
let lives = 6;

function update(){
document.getElementById("word").innerHTML = display.join(" ");
document.getElementById("lives").innerHTML = lives;
}
update();

function guessLetter(){
let letter=document.getElementById("letter").value.toLowerCase();
document.getElementById("letter").value="";
let found=false;

for(let i=0;i<word.length;i++){
if(word[i]===letter){
display[i]=letter;
found=true;
}
}

if(!found) lives--;

update();

if(!display.includes("_"))
document.getElementById("message").innerHTML="🎉 You Win!";

if(lives===0)
document.getElementById("message").innerHTML="💀 Game Over! Word was: "+word;
}