const addJobBtn = document.getElementById("addJobBtn");
const jobContainer = document.getElementById("jobContainer");
const jobCount = document.getElementById("jobCount");

function updateJobCount() {
    const totalJobs = document.querySelectorAll(".job-card").length;
    jobCount.innerText = totalJobs;
}

addJobBtn.addEventListener("click", function () {

    const title = document.getElementById("jobTitle").value.trim();
    const company = document.getElementById("companyName").value.trim();

    if (title === "" || company === "") {
        alert("Please fill all fields!");
        return;
    }

    const jobCard = document.createElement("div");
    jobCard.classList.add("job-card");
    jobCard.style.background = "white";
    jobCard.style.padding = "15px";
    jobCard.style.margin = "10px";
    jobCard.style.borderRadius = "10px";
    jobCard.style.display = "inline-block";
    jobCard.style.width = "200px";
    jobCard.style.boxShadow = "0 3px 8px rgba(0,0,0,0.08)";
    jobCard.style.transition = "0.3s";

    jobCard.innerHTML = `
        <h3>${title}</h3>
        <p>${company}</p>
        <button class="applyBtn">Apply</button>
        <button class="deleteBtn" style="background:red;">Delete</button>
    `;

    const applyBtn = jobCard.querySelector(".applyBtn");
    applyBtn.addEventListener("click", function () {
        applyBtn.innerText = "Applied";
        applyBtn.disabled = true;
        applyBtn.style.background = "green";
    });

    const deleteBtn = jobCard.querySelector(".deleteBtn");
    deleteBtn.addEventListener("click", function () {
        jobCard.remove();
        updateJobCount();
    });

    jobContainer.appendChild(jobCard);

    updateJobCount();

    document.getElementById("jobTitle").value = "";
    document.getElementById("companyName").value = "";
});
