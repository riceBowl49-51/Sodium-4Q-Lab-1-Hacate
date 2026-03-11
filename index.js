function validateForm() {
    let userName = document.forms["checkout-form"]["userName"].value;
    document.forms["checkout-form"]["userName"].value = userName.trim();
    if (userName.trim() === "") {
        alert("Enter name!");
        return false;
    }

    return true;
}