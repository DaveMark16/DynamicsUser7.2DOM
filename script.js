document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const fname = document.getElementById("fname").value;
    const lname = document.getElementById("lname").value;
    const age = document.getElementById("age").value;
    const country = document.getElementById("country").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;

    const table = document.getElementById("userTable");
    const row = table.insertRow();

    row.innerHTML = `
          <td>${fname}</td>
          <td>${lname}</td>
          <td>${age}</td>
          <td>${country}</td>
          <td>${gender}</td>
        `;

    this.reset();
  });
