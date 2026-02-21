const form = document.getElementById("registerForm");
const tableBody = document.getElementById("userTable");
const alertContainer = document.getElementById("alertContainer");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get input values
  const fname = document.getElementById("fname").value.trim();
  const lname = document.getElementById("lname").value.trim();
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;

  // Clear previous alerts
  alertContainer.innerHTML = "";

  // Validation: Check if all fields are filled
  if (!fname || !lname || !age || !gender) {
    showAlert("All fields are required!", "danger");
    return;
  }

  // Validation: Check if age is greater than 0
  if (Number(age) <= 0) {
    showAlert("Age must be greater than 0!", "danger");
    return;
  }

  // Add data to table
  const row = document.createElement("tr");
  row.innerHTML = `
        <td>${fname}</td>
        <td>${lname}</td>
        <td>${age}</td>
        <td>${gender}</td>
    `;
  tableBody.appendChild(row);

  // Clear form and show success message
  form.reset();
  showAlert("User registered successfully!", "success");
});

function showAlert(message, type) {
  const alertDiv = document.createElement("div");
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
  alertDiv.role = "alert";
  alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
  alertContainer.appendChild(alertDiv);
}
