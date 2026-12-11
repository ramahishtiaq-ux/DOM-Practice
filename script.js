let heading = document.getElementById("heading");
let para = document.getElementById("para");
let changebtn = document.getElementById("changebtn");
let colorbtn = document.getElementById("colorbtn");
let studentName = document.getElementById("studentName");
let addBtn = document.getElementById("addbtn");
let studentlist = document.getElementById("studentlist");
changeBtn.addEventListener("click", function() {

    heading.innerHTML = "Welcome Students";

});
colorBtn.addEventListener("click", function() {

    para.style.color = "red";

});
addBtn.addEventListener("click", function() {

    let name = studentName.value.trim();

    if (name === "") {
        alert("Please enter student name");
        return;
    }
     let li = document.createElement("li");
    li.innerHTML = name;
    let deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = "Delete";
    deleteBtn.addEventListener("click", function() {

        li.remove();

    });
    li.appendChild(deleteBtn);
    studentList.appendChild(li);
    studentName.value = "";

});