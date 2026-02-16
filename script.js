let addBtn = document.querySelector("#addJobBtn");

let title = document.querySelector("#jobTitle");
let company = document.querySelector("#companyName");

let container = document.querySelector("#jobContainer");
let jobCount = document.querySelector("#jobCount");


function updateCount(){
    jobCount.innerText = document.querySelectorAll(".job-card").length;
}


addBtn.addEventListener("click", function(){

    if(title.value=="" || company.value==""){
        alert("Fill all fields");
        return;
    }

    let div = document.createElement("div");
    div.className = "job-card";

    let h3 = document.createElement("h3");
    h3.innerText = title.value;

    let p = document.createElement("p");
    p.innerText = "Company: " + company.value;

    let applyBtn = document.createElement("button");
    applyBtn.innerText = "Apply Now";
    applyBtn.className = "apply-btn";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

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

    if(e.target.className == "apply-btn"){
        e.target.innerText = "Applied";
    }

    if(e.target.className == "delete-btn"){
        e.target.parentElement.remove();
        updateCount();
    }

});

updateCount();
