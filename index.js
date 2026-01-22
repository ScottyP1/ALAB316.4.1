const registrationForm = document.querySelector('#registration');
const loginForm = document.querySelector('#login');

// * Error container
const errorDisplay = document.querySelector('#errorDisplay');

// ?____________________________________________________________________________________________________________ Register form data
// * Extract all data from registration form
registrationForm.addEventListener('submit', (e) => {
    e.preventDefault()
    clearError()
    const data = new FormData(e.target);

    const username = localStorage.getItem(data.get('username'));

    if (username) return setError('Username already exists');

    if (!validateUsername(data.get('username'))) return;
    if (!validateEmail(data.get('email'))) return;
    if (!validatePassword(data.get('password'), data.get('passwordCheck'), data.get('username'))) return;
    if (!validateUsername(data.get('username'))) return;
    if (!validateTerms(data.get('terms'))) return;

    const formDataObj = Object.fromEntries(data.entries());
    let dataToStore = {};

    for (let [key, value] of formDataObj.entries()) {
        if (key === 'passwordCheck') return;
        if (typeof value === 'string') {
            dataToStore[key] = value.toLowerCase();
        } else {
            dataToStore[key] = value;
        }
    }

    localStorage.setItem(data.get('username'), JSON.stringify(dataToStore));
    clearError();


})

// ?____________________________________________________________________________________________________________ Error handling
// * Display error inside error display
const setError = (error, success = false) => {
    if (success) {
        errorDisplay.style.display = 'flex';
        errorDisplay.style.backgroundColor = 'green'
        errorDisplay.style.color = 'white'

        errorDisplay.textContent = '';
        const h1node = document.createElement('h1');
        h1node.textContent = 'Successfully logged in';
        errorDisplay.appendChild(h1node);
    }
    else {
        errorDisplay.style.display = 'flex';
        errorDisplay.textContent = '';
        const h1node = document.createElement('h1');
        h1node.textContent = error;
        errorDisplay.appendChild(h1node);
    }

};
// * Clear error inside error display
const clearError = () => {
    errorDisplay.textContent = '';
    errorDisplay.style.display = 'none';
};


// ?____________________________________________________________________________________________________________ Username Validation
// // The username cannot be blank.
// // The username must be at least four characters long.
// //The username must contain at least two unique characters.
// //The username cannot contain any special characters or whitespace.
const validateUsername = (username, type = 'register') => {
    if (!username) return setError('Username required.');

    if (type === 'register') {
        const contains2Unique = new Set(username).size >= 2;
        const containsSpecial = /[^a-zA-Z0-9]/.test(username);

        if (!contains2Unique) return setError('Username must contain 2 unique characters.');
        if (containsSpecial) return setError('Username cannot contain any special characters or whitespace.');
        clearError();
        return true;
    }
    else {
        const user = localStorage.getItem(username)
        if (!user) return setError("User not found.");

        clearError();
        return true
    }
};


// ? ____________________________________________________________________________________________________________ Email Validation
// // The email must be a valid email address.
// // The email must not be from the domain "example.com."
const validateEmail = (email) => {
    if (/example.com/.test(email)) return setError('Email must not contain example.com');
    clearError();
    return true;
}

// ? ____________________________________________________________________________________________________________ Password Validation
// // Passwords must be at least 12 characters long.
// // Passwords must have at least one uppercase and one lowercase letter.
// //: Passwords must contain at least one number.
// // Passwords must contain at least one special character.
// // Passwords cannot contain the word "password" (uppercase, lowercase, or mixed).
// // Passwords cannot contain the username.
// // Both passwords must match.
const validatePassword = (password, passwordCheck, username, type = 'register') => {
    if (!password) return setError('Password required');

    if (type === 'register') {
        if (!/[a-z]/.test(password) && !/[A-Z]/.test(password)) return setError('Password must contain one Uppercase and Lowercase character.');
        if (!/[0-9]/.test(password)) return setError('Password must contain at least 1 number.');
        if (!/[^a-z0-9]/i.test(password)) return setError('Password must contain one special character.')
        if (/password/.test(password)) return setError('Password must contain one special character.')
        if (password === username) return setError('Password must not contain username.')
        if (password !== passwordCheck) return setError('Passwords must match.')
        clearError();
        return true;
    }
    else {
        const stored = localStorage.getItem(username);
        if (stored) {
            const user = JSON.parse(stored);
            console.log(user.password);
            if (user.password === password) {
                clearError();
                return true
            }
            return setError('Incorect Password.')
        }
        return setError('User not found')
    }
}

const validateTerms = (terms) => {
    if (!terms) return setError('Must accept terms to continue.');
    clearError();
    return true;
}



// ? ____________________________________________________________________________________________________________ Login section

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const userName = formData.get('username');
    const pw = formData.get('password');

    if (!validateUsername(userName, 'login')) return;
    if (!validatePassword(pw, null, userName, 'login')) return;

    clearError()
    setError('Login Successful', success = true)
})
