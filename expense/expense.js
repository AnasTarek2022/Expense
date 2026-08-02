const nameInput = document.getElementById("name");
const moneyInput = document.getElementById("money");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const total = document.getElementById("total");

let students = [];

addBtn.addEventListener("click", addName);

function addName(){

    let name = nameInput.value;
    let money = Number(moneyInput.value);

    if(name === "" || moneyInput.value === ""){
        alert("Please fill all fields");
        return;
    }

    students.push({
        name:name,
        money:money
    });

    displayStudents();

    nameInput.value="";
    moneyInput.value="";
}

function displayStudents(){

    tableBody.innerHTML="";

    let sum = 0;

    students.forEach(function(student,index){

        sum += student.money;

        let row = `
        <tr>
            <td>${student.name}</td>
            <td>${student.money}</td>
            <td>
                <button class="delete" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

        tableBody.innerHTML += row;

    });

    total.innerHTML = sum;

}

