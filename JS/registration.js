function handleSubmit() {
    // Get values
    const firstName = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const gender = document.getElementById("gender").value;

    if (gender === "") {
        alert("Please select your gender");
        return false;
    }

    alert(
        "Registration Successful!\n\n" +
        "Name: " + firstName + "\n" +
        "Email: " + email + "\n" +
        "Gender: " + gender
    );

    return true; // allows form submission
}
