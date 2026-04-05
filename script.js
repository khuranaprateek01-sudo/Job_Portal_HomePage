let addBtn = document.querySelector("#addJobBtn");
let title = document.querySelector("#jobTitle");
let company = document.querySelector("#companyName");
let container = document.querySelector("#jobContainer");
let jobCount = document.querySelector("#jobCount");
let searchInput = document.querySelector("#searchJob");

function updateCount(){
    jobCount.innerText = document.querySelectorAll(".job-card").length;
}

addBtn.addEventListener("click", function(){

    if(title.value.trim() === "" || company.value.trim() === ""){
        alert("Fill all fields");
        return;
    }

    let div = document.createElement("div");
    div.classList.add("job-card");

    let h3 = document.createElement("h3");
    h3.innerText = title.value;

    let p = document.createElement("p");
    p.innerText = "Company: " + company.value;

    let applyBtn = document.createElement("button");
    applyBtn.innerText = "Apply Now";
    applyBtn.classList.add("apply-btn");

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(applyBtn);
    div.appendChild(deleteBtn);

    container.appendChild(div);

    title.value = "";
    company.value = "";

    updateCount();
});

document.addEventListener("click", function(e){

    if(e.target.classList.contains("apply-btn")){
        e.target.innerText = "Applied";
        e.target.disabled = true;
        e.target.style.backgroundColor = "gray";
    }

    if(e.target.classList.contains("delete-btn")){
        e.target.parentElement.remove();
        updateCount();
    }

});

searchInput.addEventListener("input", function () {

    let searchValue = searchInput.value.toLowerCase();
    let allJobs = document.querySelectorAll(".job-card");

    allJobs.forEach(function (job) {

        let titleText = job.querySelector("h3").innerText.toLowerCase();
        let companyText = job.querySelector("p").innerText.toLowerCase();

        if (titleText.includes(searchValue) || companyText.includes(searchValue)) {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }

    });

});

updateCount();