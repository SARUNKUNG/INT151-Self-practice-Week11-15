import config from "../config/config.js";
import {showErrorDialog} from "./myLib/showErrorDialog.js";

async function loadPlans() {
  try {
    const response = await fetch(`${config.API_BASE_URL}/v1/study-plans`);
    console.log(response);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Data from API:", data);
    renderTable(data.data || data);

  } catch (error) {
    console.error("Error loading study plans:", error);
    showErrorDialog("There is a problem. Please try again later.");
  }
}

function createManageButton() {
  const buttonmanage = document.querySelector(".ecors-button-manage");
  const btn = document.createElement("button");

  btn.className = "managebtn";
  btn.textContent = "Manage study plan declaration and course reservation";
  buttonmanage.appendChild(btn);
    btn.addEventListener('click', (e) => {
    window.location.href = "reserve.html"
  });
}
createManageButton();

function renderTable(data) {
  const tblElement = document.getElementById("planTable");

  tblElement.innerHTML = "";

  data.forEach(d => {
    const tr = document.createElement("tr");
    tr.className = "ecors-row";

    const tdId = document.createElement("td");
    tdId.className = "ecors-id";
    tdId.textContent = d.id;

    const tdPlanCode = document.createElement("td");
    tdPlanCode.className = "ecors-planCode";
    tdPlanCode.textContent = d.planCode;

    const tdNameEng = document.createElement("td");
    tdNameEng.className = "ecors-nameEng";
    tdNameEng.textContent = d.nameEng;

    const tdNameTh = document.createElement("td");
    tdNameTh.className = "ecors-nameTh";
    tdNameTh.textContent = d.nameTh;

    tr.appendChild(tdId);
    tr.appendChild(tdPlanCode);
    tr.appendChild(tdNameEng);
    tr.appendChild(tdNameTh);

    tblElement.appendChild(tr);
  });
}

window.addEventListener("DOMContentLoaded", loadPlans);