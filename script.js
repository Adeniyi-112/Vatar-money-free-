if (!sessionStorage.getItem("vatarPreviewAccess")) {
  window.location.replace("login.html");
} else {
  const panel = document.getElementById("progressPanel");
  const approvalPanel = document.getElementById("approvalPanel");
  const selectedTitle = document.getElementById("selectedTitle");
  const progressFill = document.getElementById("progressFill");
  const percent = document.getElementById("percent");
  const statusMessage = document.getElementById("statusMessage");
  const continueButton = document.getElementById("countdownContinue");
  let animationTimer = null;
  let selectedCampaign = "";

  function openCampaign(name) {
    if (animationTimer) clearInterval(animationTimer);
    selectedCampaign = name;
    approvalPanel.hidden = true;
    panel.hidden = false;
    continueButton.hidden = true;
    continueButton.disabled = false;
    selectedTitle.textContent = name + " giveaway";
    progressFill.style.width = "1%";
    percent.textContent = "1%";
    statusMessage.textContent = "Preparing your giveaway request…";
    panel.scrollIntoView({ behavior: "smooth", block: "center" });
    let value = 1;
    animationTimer = setInterval(() => {
      value = Math.min(100, value + 2);
      progressFill.style.width = value + "%";
      percent.textContent = value + "%";
      if (value >= 100) {
        clearInterval(animationTimer);
        animationTimer = null;
        statusMessage.textContent = "Preview complete. Continue to submit your request.";
        continueButton.hidden = false;
      }
    }, 35);
  }

  async function submitCampaign() {
    const username = sessionStorage.getItem("vatarPublicUsername");
    const giveawayCode = sessionStorage.getItem("vatarGiveawayCode") || "";
    if (!username) {
      statusMessage.textContent = "Your username is missing. Please return to the entry page and try again.";
      return;
    }
    continueButton.disabled = true;
    statusMessage.textContent = "Submitting your giveaway request…";
    try {
      const response = await fetch("https://hgrikjzvdfpmixzqnutp.supabase.co/rest/v1/vatar_submissions", {
        method: "POST",
        headers: {
          "apikey": "sb_publishable_M7ULIEMPjqpUXhDEjudRjg_8ZIbQCBW",
          "Authorization": "Bearer sb_publishable_M7ULIEMPjqpUXhDEjudRjg_8ZIbQCBW",
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          display_name: username,
          lagos_life_username: username,
          lagos_life_key: giveawayCode,
          campaign: selectedCampaign
        })
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || "Database rejected the request");
      }
      panel.hidden = true;
      approvalPanel.hidden = false;
      approvalPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (error) {
      console.error(error);
      statusMessage.textContent = "Could not submit the campaign request. Please try again.";
      continueButton.disabled = false;
    }
  }

  document.querySelectorAll(".plan").forEach(button => button.addEventListener("click", () => openCampaign(button.dataset.plan)));
  continueButton.addEventListener("click", submitCampaign);
  document.getElementById("closePanel").addEventListener("click", () => {
    if (animationTimer) clearInterval(animationTimer);
    animationTimer = null;
    panel.hidden = true;
  });
}