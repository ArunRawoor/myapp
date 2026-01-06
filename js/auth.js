// js/auth.js

document.addEventListener('DOMContentLoaded', () => {
    // Listen for auth state changes
    auth.onAuthStateChanged(user => {
        if (user) {
            console.log("User is logged in:", user.email);
            // If on login or register page, redirect to dashboard
            const path = window.location.pathname;
            if (path.includes('login.html') || path.includes('register.html')) {
                window.location.href = 'dashboard.html';
            }
            updateNavForLoggedInUser();
        } else {
            console.log("User is logged out");
            // If on dashboard, redirect to login
            if (window.location.pathname.includes('dashboard.html')) {
                window.location.href = 'login.html';
            }
            updateNavForLoggedOutUser();
        }
    });

    // Handle Login Form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            auth.signInWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    // Signed in
                    alert("Login Successful!");
                    window.location.href = 'dashboard.html';
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    alert("Error: " + errorMessage);
                });
        });
    }

    // Handle Register Form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const name = document.getElementById('name').value; // Assuming there's a name field

            auth.createUserWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    // Signed up
                    const user = userCredential.user;
                    // Update profile with name
                    user.updateProfile({
                        displayName: name
                    }).then(() => {
                        // Store additional user data in Firestore
                        db.collection("users").doc(user.uid).set({
                            name: name,
                            email: email,
                            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                            height: null,
                            weight: null,
                            age: null
                        }).then(() => {
                            alert("Registration Successful!");
                            window.location.href = 'dashboard.html';
                        });
                    });
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    alert("Error: " + errorMessage);
                });
        });
    }

    // Handle Logout
    window.logout = function () {
        auth.signOut().then(() => {
            alert("Logged out successfully.");
            window.location.href = 'index.html';
        }).catch((error) => {
            console.error("Logout error", error);
        });
    }
});

function updateNavForLoggedInUser() {
    // This function will look for the nav auth buttons and change them
    const navAuthContainer = document.querySelector('nav div:last-child');
    if (navAuthContainer) {
        navAuthContainer.innerHTML = `
            <a href="dashboard.html" class="btn btn-primary" style="margin-right: 10px;">Dashboard</a>
            <button onclick="logout()" class="btn btn-outline">Logout</button>
        `;
    }
}

function updateNavForLoggedOutUser() {
    const navAuthContainer = document.querySelector('nav div:last-child');
    if (navAuthContainer) {
        navAuthContainer.innerHTML = `
            <a href="login.html" class="btn btn-outline" style="margin-right: 10px;">Login</a>
            <a href="register.html" class="btn btn-primary">Join Now</a>
        `;
    }
}
