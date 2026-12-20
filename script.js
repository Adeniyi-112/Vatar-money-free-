const panel=document.getElementById("progressPanel");
const selectedTitle=document.getElementById("selectedTitle");
const progressFill=document.getElementById("progressFill");
const percent=document.getElementById("percent");
const statusMessage=document.getElementById("statusMessage");
const countdownBox=document.getElementById("countdownBox");
let animationTimer=null;

function openCampaign(name){
  if(animationTimer) clearInterval(animationTimer);
  panel.hidden=false;
  countdownBox.hidden=true;
  selectedTitle.textContent=name+" giveaway";
  progressFill.style.width="1%";
  percent.textContent="1%";
  statusMessage.textContent="Running a sample visual animation...";
  panel.scrollIntoView({behavior:"smooth",block:"center"});
  let value=1;
  animationTimer=setInterval(()=>{
    value=Math.min(100,value+1);
    progressFill.style.width=value+"%";
    percent.textContent=value+"%";
    if(value===100){
      clearInterval(animationTimer);
      animationTimer=null;
      statusMessage.textContent="Demo animation complete.";
      countdownBox.hidden=false;
    }
  },35);
}

document.querySelectorAll(".plan").forEach(button=>{
  button.addEventListener("click",()=>openCampaign(button.dataset.plan));
});

document.getElementById("closePanel").addEventListener("click",()=>{
  if(animationTimer) clearInterval(animationTimer);
  animationTimer=null;
  panel.hidden=true;
});
