// ==============================
//   Student Management System
//   Simple JavaScript (app.js)
// ==============================

const API = "http://localhost:3000/api";

// ── Load data when page opens ──
window.onload = function () {
  loadStudents();
  loadCourses();
  loadEnrollments();
  loadDropdowns();
};

// ==============================
//  TAB SWITCHING
// ==============================
function showTab(tabName) {
  // Hide all tabs
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));

  // Show selected tab
  document.getElementById("tab-" + tabName).classList.add("active");
  event.target.classList.add("active");
}

// ==============================
//  STUDENTS
// ==============================

// Load all students from database and show in table
async function loadStudents() {
  const tbody = document.getElementById("students-tbody");
  tbody.innerHTML = '<tr><td colspan="6" class="msg">Loading...</td></tr>';

  try {
    const response = await fetch(API + "/students");
    const result = await response.json();

    if (result.success && result.data.length > 0) {
      tbody.innerHTML = "";
      result.data.forEach((student, index) => {
        tbody.innerHTML += `
          <tr>
            <td>${index + 1}</td>
            <td>${student.first_name} ${student.last_name}</td>
            <td>${student.email}</td>
            <td>${student.phone || "—"}</td>
            <td>${student.gender || "—"}</td>
            <td>
              <button class="btn-red" onclick="deleteStudent(${student.student_id})">Delete</button>
            </td>
          </tr>
        `;
      });
    } else {
      tbody.innerHTML =
        '<tr><td colspan="6" class="msg">No students found. Add one above!</td></tr>';
    }
  } catch (error) {
    tbody.innerHTML =
      '<tr><td colspan="6" class="msg">Error: Is the server running?</td></tr>';
  }
}

// Add a new student to database
async function addStudent() {
  const firstName = document.getElementById("s-fname").value.trim();
  const lastName = document.getElementById("s-lname").value.trim();
  const email = document.getElementById("s-email").value.trim();
  const phone = document.getElementById("s-phone").value.trim();
  const gender = document.getElementById("s-gender").value;
  const dob = document.getElementById("s-dob").value;

  // Simple validation
  if (!firstName || !lastName || !email) {
    showMessage("Please fill in First Name, Last Name and Email!", "error");
    return;
  }

  try {
    const response = await fetch(API + "/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: phone,
        gender: gender,
        date_of_birth: dob,
      }),
    });

    const result = await response.json();

    if (result.success) {
      showMessage("Student added successfully! ✅", "success");
      clearStudentForm();
      loadStudents();
      loadDropdowns(); // refresh dropdowns in enrollment tab
    } else {
      showMessage(result.message, "error");
    }
  } catch (error) {
    showMessage("Error: Could not connect to server.", "error");
  }
}

// Delete a student from database
async function deleteStudent(id) {
  const confirm = window.confirm(
    "Are you sure you want to delete this student?",
  );
  if (!confirm) return;

  try {
    const response = await fetch(API + "/students/" + id, { method: "DELETE" });
    const result = await response.json();

    if (result.success) {
      showMessage("Student deleted! ✅", "success");
      loadStudents();
      loadDropdowns();
    } else {
      showMessage(result.message, "error");
    }
  } catch (error) {
    showMessage("Error: Could not delete student.", "error");
  }
}

// Clear student form fields after adding
function clearStudentForm() {
  document.getElementById("s-fname").value = "";
  document.getElementById("s-lname").value = "";
  document.getElementById("s-email").value = "";
  document.getElementById("s-phone").value = "";
  document.getElementById("s-gender").value = "";
  document.getElementById("s-dob").value = "";
}

// ==============================
//  COURSES
// ==============================

// Load all courses from database and show in table
async function loadCourses() {
  const tbody = document.getElementById("courses-tbody");
  tbody.innerHTML = '<tr><td colspan="6" class="msg">Loading...</td></tr>';

  try {
    const response = await fetch(API + "/courses");
    const result = await response.json();

    if (result.success && result.data.length > 0) {
      tbody.innerHTML = "";
      result.data.forEach((course, index) => {
        tbody.innerHTML += `
          <tr>
            <td>${index + 1}</td>
            <td>${course.course_name}</td>
            <td>${course.course_code}</td>
            <td>${course.credits}</td>
            <td>${course.instructor || "—"}</td>
            <td>
              <button class="btn-red" onclick="deleteCourse(${course.course_id})">Delete</button>
            </td>
          </tr>
        `;
      });
    } else {
      tbody.innerHTML =
        '<tr><td colspan="6" class="msg">No courses found. Add one above!</td></tr>';
    }
  } catch (error) {
    tbody.innerHTML =
      '<tr><td colspan="6" class="msg">Error: Is the server running?</td></tr>';
  }
}

// Add a new course to database
async function addCourse() {
  const name = document.getElementById("c-name").value.trim();
  const code = document.getElementById("c-code").value.trim().toUpperCase();
  const credits = document.getElementById("c-credits").value;
  const instructor = document.getElementById("c-instructor").value.trim();

  if (!name || !code) {
    showMessage("Please fill in Course Name and Code!", "error");
    return;
  }

  try {
    const response = await fetch(API + "/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        course_name: name,
        course_code: code,
        credits: credits,
        instructor: instructor,
      }),
    });

    const result = await response.json();

    if (result.success) {
      showMessage("Course added successfully! ✅", "success");
      clearCourseForm();
      loadCourses();
      loadDropdowns();
    } else {
      showMessage(result.message, "error");
    }
  } catch (error) {
    showMessage("Error: Could not connect to server.", "error");
  }
}

// Delete a course from database
async function deleteCourse(id) {
  const confirm = window.confirm(
    "Are you sure you want to delete this course?",
  );
  if (!confirm) return;

  try {
    const response = await fetch(API + "/courses/" + id, { method: "DELETE" });
    const result = await response.json();

    if (result.success) {
      showMessage("Course deleted! ✅", "success");
      loadCourses();
      loadDropdowns();
    } else {
      showMessage(result.message, "error");
    }
  } catch (error) {
    showMessage("Error: Could not delete course.", "error");
  }
}

// Clear course form fields
function clearCourseForm() {
  document.getElementById("c-name").value = "";
  document.getElementById("c-code").value = "";
  document.getElementById("c-credits").value = "3";
  document.getElementById("c-instructor").value = "";
}

// ==============================
//  ENROLLMENTS
// ==============================

// Load all enrollments (uses JOIN query in backend)
async function loadEnrollments() {
  const tbody = document.getElementById("enrollments-tbody");
  tbody.innerHTML = '<tr><td colspan="7" class="msg">Loading...</td></tr>';

  try {
    const response = await fetch(API + "/enrollments");
    const result = await response.json();

    if (result.success && result.data.length > 0) {
      tbody.innerHTML = "";
      result.data.forEach((enroll, index) => {
        tbody.innerHTML += `
          <tr>
            <td>${index + 1}</td>
            <td>${enroll.student_name}</td>
            <td>${enroll.course_name}</td>
            <td>${enroll.course_code}</td>
            <td>${enroll.grade}</td>
            <td>${enroll.status}</td>
            <td>
              <button class="btn-red" onclick="deleteEnrollment(${enroll.enrollment_id})">Delete</button>
            </td>
          </tr>
        `;
      });
    } else {
      tbody.innerHTML =
        '<tr><td colspan="7" class="msg">No enrollments found. Enroll a student above!</td></tr>';
    }
  } catch (error) {
    tbody.innerHTML =
      '<tr><td colspan="7" class="msg">Error: Is the server running?</td></tr>';
  }
}

// Enroll a student in a course
async function addEnrollment() {
  const studentId = document.getElementById("e-student").value;
  const courseId = document.getElementById("e-course").value;
  const grade = document.getElementById("e-grade").value;
  const status = document.getElementById("e-status").value;

  if (!studentId || !courseId) {
    showMessage("Please select both a Student and a Course!", "error");
    return;
  }

  try {
    const response = await fetch(API + "/enrollments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id: studentId,
        course_id: courseId,
        grade: grade,
        status: status,
      }),
    });

    const result = await response.json();

    if (result.success) {
      showMessage("Student enrolled successfully! ✅", "success");
      loadEnrollments();
    } else {
      showMessage(result.message, "error");
    }
  } catch (error) {
    showMessage("Error: Could not connect to server.", "error");
  }
}

// Delete an enrollment
async function deleteEnrollment(id) {
  const confirm = window.confirm("Remove this enrollment?");
  if (!confirm) return;

  try {
    const response = await fetch(API + "/enrollments/" + id, {
      method: "DELETE",
    });
    const result = await response.json();

    if (result.success) {
      showMessage("Enrollment removed! ✅", "success");
      loadEnrollments();
    } else {
      showMessage(result.message, "error");
    }
  } catch (error) {
    showMessage("Error: Could not delete enrollment.", "error");
  }
}

// Fill dropdowns in Enrollment tab with latest students and courses
async function loadDropdowns() {
  try {
    // Load students into dropdown
    const sRes = await fetch(API + "/students");
    const sData = await sRes.json();
    const studentSelect = document.getElementById("e-student");
    studentSelect.innerHTML = '<option value="">-- Select Student --</option>';
    if (sData.success) {
      sData.data.forEach((s) => {
        studentSelect.innerHTML += `<option value="${s.student_id}">${s.first_name} ${s.last_name}</option>`;
      });
    }

    // Load courses into dropdown
    const cRes = await fetch(API + "/courses");
    const cData = await cRes.json();
    const courseSelect = document.getElementById("e-course");
    courseSelect.innerHTML = '<option value="">-- Select Course --</option>';
    if (cData.success) {
      cData.data.forEach((c) => {
        courseSelect.innerHTML += `<option value="${c.course_id}">${c.course_name} (${c.course_code})</option>`;
      });
    }
  } catch (error) {
    console.log("Could not load dropdowns");
  }
}

// ==============================
//  SHOW MESSAGE (success/error)
// ==============================
function showMessage(text, type) {
  const box = document.getElementById("msg-box");
  box.textContent = text;
  box.className = "msg-box " + type;

  // Auto-hide after 3 seconds
  setTimeout(() => {
    box.className = "msg-box hidden";
  }, 3000);
}
