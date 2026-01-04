const inputbox = document.getElementById("inputbox");
const listcontainer = document.getElementById("listcontainer");

function addtask(){
    if(inputbox.value.trim() === ''){
        alert("You must write something!");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = inputbox.value;
    listcontainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    inputbox.value = "";
    showData();
}


listcontainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
    showData();
}, false);

function showData(){
    localStorage.setItem("data", listcontainer.innerHTML);
}

function showTask(){
    listcontainer.innerHTML = localStorage.getItem("data") || "";
}



showTask();
