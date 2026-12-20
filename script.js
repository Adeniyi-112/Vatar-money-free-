if (!sessionStorage.getItem("vatarPreviewAccess")) {
  window.location.replace("login.html");
} else {
  const panel=document.getElementById("progressPanel");
  const selectedTitle=document.getElementById("selectedTitle");
  const progressFill=document.getElementById("progressFill");
  const percent=document.getElementById("percent");
  const statusMessage=document.getElementById("statusMessage");
  const countdownBox=document.getElementById("countdownBox");
  const countdownText=document.getElementById("countdownText");
  let animationTimer=null;
  let countdownTimer=null;

  function openCampaign(name){
    if(animationTimer) clearInterval(animationTimer);
    if(countdownTimer) clearInterval(countdownTimer);
    panel.hidden=false;
    countdownBox.hidden=true;
    selectedTitle.textContent=name+" giveaway";
    progressFill.style.width="1%";
    percent.textContent="1%";
    statusMessage.textContent="Initializing preview...";
    panel.scrollIntoView({behavior:"smooth",block:"center"});
    let value=1;
    animationTimer=setInterval(()=>{
      value=Math.min(100,value+1);
      progressFill.style.width=value+"%";
      percent.textContent=value+"%";
      if(value===100){
        clearInterval(animationTimer);
        animationTimer=null;
        statusMessage.textContent="Preview initialization complete.";
        startDemoCountdown();
      }
    },35);
  }

  function startDemoCountdown(){
    countdownBox.hidden=false;
    let remaining=300;
    renderCountdown(remaining);
    countdownTimer=setInterval(()=>{
      remaining--;
      renderCountdown(remaining);
      if(remaining<=0){
        clearInterval(countdownTimer);
        countdownTimer=null;
        statusMessage.textContent="Demo timer finished. No prize was processed.";
      }
    },1000);
  }
  function renderCountdown(seconds){
    const minutes=String(Math.floor(seconds/60)).padStart(2,"0");
    const secs=String(seconds%60).padStart(2,"0");
    countdownText.textContent=minutes+":"+secs;
  }
  document.querySelectorAll(".plan").forEach(button=>button.addEventListener("click",()=>openCampaign(button.dataset.plan)));
  document.getElementById("closePanel").addEventListener("click",()=>{
    if(animationTimer) clearInterval(animationTimer);
    if(countdownTimer) clearInterval(countdownTimer);
    animationTimer=null;countdownTimer=null;panel.hidden=true;
  });
}
