// js/dashboard.js

// Check if auth is ready (handled by auth.js listener, but we can do extra setup)
auth.onAuthStateChanged(user => {
    if (user) {
        // Fetch user details from Firestore
        db.collection("users").doc(user.uid).get().then((doc) => {
            if (doc.exists) {
                const data = doc.data();
                if (data.name) {
                    document.getElementById('user-name').innerText = data.name.split(' ')[0]; // First name
                }
                if (data.weight) {
                    document.getElementById('weight-display').innerText = data.weight + " kg";
                }
                // Pre-fill BMI inputs if available
                if (data.height) document.getElementById('bmi-height').value = data.height;
                if (data.weight) document.getElementById('bmi-weight').value = data.weight;
            } else {
                console.log("No such document!");
            }
        }).catch((error) => {
            console.log("Error getting document:", error);
        });
    }
});

function calculateBMI() {
    const height = parseFloat(document.getElementById('bmi-height').value);
    const weight = parseFloat(document.getElementById('bmi-weight').value);
    const resultDiv = document.getElementById('bmi-result');

    if (!height || !weight) {
        resultDiv.innerHTML = '<span style="color: #ff4444;">Please fill in both fields.</span>';
        return;
    }

    // BMI = kg / (m * m)
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#ffcc00';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal Weight';
        color = '#00ff88';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
        color = '#ff9900';
    } else {
        category = 'Obese';
        color = '#ff4444';
    }

    resultDiv.innerHTML = `Your BMI is <span style="color: ${color}; font-size: 1.2rem;">${bmi}</span> (${category})`;

    // Ideally, update weight in Firestore if changed
    const user = auth.currentUser;
    if (user) {
        db.collection("users").doc(user.uid).update({
            weight: weight,
            height: height
        }).then(() => {
            console.log("User stats updated");
            document.getElementById('weight-display').innerText = weight + " kg";
        });
    }
}
