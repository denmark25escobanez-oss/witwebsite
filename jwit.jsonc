document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Stop the form from refreshing the page

    // Get values from inputs
    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let birthDate = document.getElementById("birthDate").value;
    let gender = document.getElementById("gender").value;

    // Store data in local storage
    localStorage.setItem("firstName", firstName);
    localStorage.setItem("lastName", lastName);
    localStorage.setItem("birthDate", birthDate);
    localStorage.setItem("gender", gender);

    // Redirect to welcome page
    window.location.href = "welcome.html";
});