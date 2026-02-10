const correctPassword = "051824";
let entered = "";

function showPage(id){
  document.querySelectorAll(".page").forEach(p=>{
    p.classList.remove("active");
    p.scrollTop = 0;
  });

  const page = document.getElementById(id);
  page.classList.add("active");
  page.scrollTop = 0;
}

function openOption(num){
  const current = document.querySelector(".page.active");
  current.classList.remove("active");

  setTimeout(()=>{
    showPage("option"+num);
  },300);
}

function goBack(){
  const current = document.querySelector(".page.active");
  current.classList.remove("active");

  setTimeout(()=>{
    showPage("page2");
  },300);
}

/* PASSCODE */
function pressKey(num){
  if(entered.length>=6) return;
  entered+=num;
  updateDots();
  if(entered.length===6) checkPasscode();
}

function deleteKey(){
  entered=entered.slice(0,-1);
  updateDots();
}

function updateDots(){
  document.querySelectorAll(".dots span")
  .forEach((d,i)=>d.classList.toggle("filled",i<entered.length));
}

function checkPasscode(){
  if(entered===correctPassword){
    showPage("page2");
  } else {
    document.getElementById("error").classList.remove("hidden");
  }
  entered="";
  updateDots();
}

function exitSite(){
  alert("Thank you for viewing this 💖");
  window.location.reload();
}
