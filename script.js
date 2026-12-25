
const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');

// Display registered students
async function loadStudents() {
    try {
        const response = await fetch('/api/students');
        const students = await response.json();

        studentList.innerHTML = '';

        if (students.length === 0) {
            studentList.innerHTML = '<p>No students registered yet.</p>';
            return;
        }

        students.forEach(student => {
            const div = document.createElement('div');
            div.className = 'student-card';

            const details = document.createElement('p');
            details.textContent =
                `${student.name} | ${student.usn} | ${student.email} | ${student.branch} | Semester ${student.semester}`;

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.addEventListener('click', () => deleteStudent(student.id));

            div.appendChild(details);
            div.appendChild(deleteButton);
            studentList.appendChild(div);
        });

    } catch (error) {
        studentList.textContent = 'Unable to load students.';
    }
}

// Register a student
studentForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const student = {
        name: document.getElementById('name').value,
        usn: document.getElementById('usn').value,
        email: document.getElementById('email').value,
        branch: document.getElementById('branch').value,
        semester: document.getElementById('semester').value
    };

    try {
        const response = await fetch('/api/students', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || 'Registration failed');
            return;
        }

        alert('Student registered successfully!');
        studentForm.reset();
        loadStudents();

    } catch (error) {
        alert('Something went wrong!');
    }
});

// Delete a student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }

    const response = await fetch(`/api/students/${id}`, {
        method: 'DELETE'
    });

    if (response.ok) {
        alert('Student deleted successfully!');
        loadStudents();
    } else {
        alert('Unable to delete student.');
    }
}

// Load students when page opens
loadStudents();

