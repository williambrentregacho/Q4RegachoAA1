// Signup Form Validation Script
// Purpose: Validates user input for the ocean conservation signup form
// Author: AI Assistant
// Date: April 17, 2026

function validateField(field) {
    if (field === 'fullname') {
        let fullname = document.getElementById('fullname').value.trim();
        let error = '';
        if (fullname === '' || fullname.length < 2) {
            error = 'Full name must be at least 2 characters.';
        }
        document.getElementById('fullnameError').innerHTML = error;
    }
}

function validateForm() {
    // Clear all error spans and success message to remove stale content from previous submissions
    document.getElementById('fullnameError').innerHTML = '';
    document.getElementById('birthdateError').innerHTML = '';
    document.getElementById('sexError').innerHTML = '';
    document.getElementById('emailError').innerHTML = '';
    document.getElementById('usernameError').innerHTML = '';
    document.getElementById('passwordError').innerHTML = '';
    document.getElementById('confirmPasswordError').innerHTML = '';
    document.getElementById('animalError').innerHTML = '';
    document.getElementById('interestsError').innerHTML = '';
    document.getElementById('visitError').innerHTML = '';
    document.getElementById('successMessage').innerHTML = '';

    let isValid = true;

    // Personal information validation section
    let fullname = document.getElementById('fullname').value.trim();
    if (fullname === '' || fullname.length < 2) {
        // Check if name is empty or too short
        document.getElementById('fullnameError').innerHTML = 'Full name must be at least 2 characters.';
        isValid = false;
    }

    let birthdate = document.getElementById('birthdate').value;
    if (birthdate === '') {
        // Ensure birthdate is provided
        document.getElementById('birthdateError').innerHTML = 'Birthdate is required.';
        isValid = false;
    } else {
        // Calculate age to ensure user is at least 13
        let today = new Date();
        let birth = new Date(birthdate);
        let age = today.getFullYear() - birth.getFullYear();
        let monthDiff = today.getMonth() - birth.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        if (age < 13) {
            document.getElementById('birthdateError').innerHTML = 'You must be at least 13 years old.';
            isValid = false;
        }
    }

    let sexRadios = document.getElementsByName('sex');
    let sexSelected = false;
    for (let i = 0; i < sexRadios.length; i++) {
        if (sexRadios[i].checked) {
            sexSelected = true;
            break;
        }
    }
    if (!sexSelected) {
        // Ensure at least one sex option is selected
        document.getElementById('sexError').innerHTML = 'Please select your sex.';
        isValid = false;
    }

    let email = document.getElementById('email').value.trim();
    let atIndex = email.indexOf('@');
    if (email === '' || atIndex === -1 || email.indexOf('.', atIndex) === -1) {
        // Validate email format: must have @ and a dot after it
        document.getElementById('emailError').innerHTML = 'Please enter a valid email address.';
        isValid = false;
    }

    // Account details validation section
    let username = document.getElementById('username').value;
    if (username.length < 8 || username.length > 20 || !/^[a-zA-Z0-9]+$/.test(username)) {
        // Check length and ensure only letters/digits
        document.getElementById('usernameError').innerHTML = 'Username must be 8-20 characters, letters and digits only.';
        isValid = false;
    }

    let password = document.getElementById('password').value;
    if (password.length < 10 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
        // Ensure minimum length and required character types
        document.getElementById('passwordError').innerHTML = 'Password must be at least 10 characters with at least one uppercase letter, one lowercase letter, and one digit.';
        isValid = false;
    }

    let confirmPassword = document.getElementById('confirmPassword').value;
    if (confirmPassword !== password) {
        // Verify passwords match exactly
        document.getElementById('confirmPasswordError').innerHTML = 'Passwords do not match.';
        isValid = false;
    }

    // Topic questions validation section
    let animal = document.getElementById('animal').value;
    if (animal === '') {
        // Ensure dropdown is not left on default blank option
        document.getElementById('animalError').innerHTML = 'Please select a marine animal.';
        isValid = false;
    }

    let interests = document.getElementsByName('interests');
    let interestSelected = false;
    for (let i = 0; i < interests.length; i++) {
        if (interests[i].checked) {
            interestSelected = true;
            break;
        }
    }
    if (!interestSelected) {
        // Ensure at least one checkbox is checked
        document.getElementById('interestsError').innerHTML = 'Please select at least one interest.';
        isValid = false;
    }

    let visitRadios = document.getElementsByName('visit');
    let visitSelected = false;
    for (let i = 0; i < visitRadios.length; i++) {
        if (visitRadios[i].checked) {
            visitSelected = true;
            break;
        }
    }
    if (!visitSelected) {
        // Ensure at least one radio button is selected for the third question
        document.getElementById('visitError').innerHTML = 'Please select how often you visit the beach.';
        isValid = false;
    }

    if (isValid) {
        // Display success message only if all validations pass
        document.getElementById('successMessage').innerHTML = 'Signup successful! Welcome to our ocean conservation community.';
    }

    return isValid;
}