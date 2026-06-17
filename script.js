const choices=["rock","paper","scissors"];
let ucount=0;
let ccount=0;
let result=document.getElementById("result");
let results=document.getElementsByClassName("results")[0];
rock=document.getElementById("rock");
paper=document.getElementById("paper");
scissors=document.getElementById("scissors");
rock.addEventListener("click",fn1);
paper.addEventListener("click",fn2);
scissors.addEventListener("click",fn3);
function fn1(){
   const idx=Math.floor(Math.random()*3);
   if(choices[idx]=="rock"){
     result.innerHTML=`It was a Draw`;
     results.style.backgroundColor="navy";
   }
   else if(choices[idx]=="paper"){
    ccount++;
    result.innerHTML=`You Lost . Paper beats Rock`;
    results.style.backgroundColor="red";
    document.getElementById("comp").innerHTML=ccount;
   }
   else{
    ucount++;
    result.innerHTML=`You Won. Rock beats Scissors`;
    results.style.backgroundColor="green";
    document.getElementById("user").innerHTML=ucount;
   }
}
function fn2(){
   const idx=Math.floor(Math.random()*3);
   if(choices[idx]=="paper"){
     result.innerHTML=`It was a Draw`;
     results.style.backgroundColor="navy";
   }
   else if(choices[idx]=="scissors"){
    ccount++;
    result.innerHTML=`You Lost . Scissors Beat Paper`;
    results.style.backgroundColor="red";
    document.getElementById("comp").innerHTML=ccount;
   }
   else{
    ucount++;
    result.innerHTML=`You Won. Paper beats Rock`;
    results.style.backgroundColor="green";
    document.getElementById("user").innerHTML=ucount;
   }
}
function fn3(){
   const idx=Math.floor(Math.random()*3);
   if(choices[idx]=="scissors"){
     result.innerHTML=`It was a Draw`;
     results.style.backgroundColor="navy";
   }
   else if(choices[idx]=="rock"){
    ccount++;
    result.innerHTML=`You Lost . Rock beats Scissors`;
    results.style.backgroundColor="red";
     document.getElementById("comp").innerHTML=ccount;
   }
   else{
    ucount++;
    result.innerHTML=`You Won. Scissors beats Paper`;
    results.style.backgroundColor="green";
    document.getElementById("user").innerHTML=ucount;
   }
}