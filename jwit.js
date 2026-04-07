document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    
    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let birthDate = document.getElementById("birthDate").value;
    let gender = document.getElementById("gender").value;

    localStorage.setItem("firstName", firstName);
    localStorage.setItem("lastName", lastName);
    localStorage.setItem("birthDate", birthDate);
    localStorage.setItem("gender", gender);

    
    window.location.href = "home.html";
}); 

function logoutUser() {
    
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    localStorage.removeItem("birthDate");
    localStorage.removeItem("gender");

    
    window.location.href = "index.html"; 
}