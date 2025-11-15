const API_URL = "http://localhost:5000/api/students";

document.addEventListener("DOMContentLoaded", () => {
    fetchStudents();
});

document.getElementById("studentForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const regdNo = document.getElementById("regdNo").value;

    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, regdNo })
    });

    if (response.ok) {
        fetchStudents();
        e.target.reset();
    }
});

async function fetchStudents() {
    const response = await fetch(API_URL);
    const students = await response.json();
    
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.regdNo}</td>
            <td>
                <button onclick="deleteStudent('${student._id}')">Delete</button>
            </td>
        `;
        studentList.appendChild(row);
    });
}

async function deleteStudent(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchStudents();
}
