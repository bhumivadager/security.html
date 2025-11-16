function fakeEncrypt(){
  let t=document.getElementById('plain').value;
  if(!t){return;}
  document.getElementById('codeOut').innerText=
    btoa(t.split('').reverse().join(''));
}
function fakeDecrypt(){
  let t=document.getElementById('codeOut').innerText;
  if(!t){return;}
  document.getElementById('plain').value=
    atob(t).split('').reverse().join('');
}
const quiz=[
  {q:"What does a firewall do?",
   o:["Protects network from unsafe traffic","Stores passwords","Boosts internet speed"],a:0},
  {q:"What is encryption?",
   o:["Locking data so others can't read it","Deleting data","Slowing the network"],a:0},
  {q:"What is a VPN used for?",
   o:["Secure private connection","Gaming","Battery saving"],a:0}
];
let qi=0;
function loadQ(){
  let q=quiz[qi];
  document.getElementById('qText').innerText=q.q;
  let optDiv=document.getElementById('opts');
  optDiv.innerHTML='';
  q.o.forEach((x,i)=>{
    let b=document.createElement('button');
    b.innerText=x;
    b.onclick=()=>{
      b.classList.add(i===q.a?"correct":"wrong");
      document.getElementById('qResult').innerText=
        i===q.a?"Correct!":"Wrong!";
    };
    optDiv.appendChild(b);
  });
}
function nextQ(){qi=(qi+1)%quiz.length;loadQ();}
window.onload=loadQ;
