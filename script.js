const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        // Get input values using correct HTML IDs
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const registerMessage = document.getElementById("registerMessage");

        // Check empty fields
        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill all fields!");
            return;
        }

        // Check password match
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Check password length
        if (password.length < 8) {
            alert("Password must contain at least 8 characters!");
            return;
        }

        try {
            if (registerMessage) {
                registerMessage.textContent = "Creating your account...";
            }

            const response = await fetch(
                "http://localhost:3000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                alert("Account Created Successfully!");

                registerForm.reset();

                // Redirect to Login Page
                window.location.href = "login.html";

            } else {
                alert(data.message || "Registration Failed!");

                if (registerMessage) {
                    registerMessage.textContent =
                        data.message || "Registration Failed!";
                }
            }

        } catch (error) {
            console.error("Registration Error:", error);

            alert("Backend connection failed! Please check your server.");

            if (registerMessage) {
                registerMessage.textContent =
                    "Unable to connect to backend server.";
            }
        }
    });
}