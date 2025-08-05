document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const dashboard = document.getElementById("dashboard");
    const logoutBtn = document.getElementById("logout-btn");

    const API_URL = "http://localhost:7002/api";

    // Handle Registration
    if (registerForm) {
        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            const role = document.getElementById("role").value;

            try {
                const res = await fetch(`${API_URL}/auth/register`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username, password, role }),
                });
                const data = await res.json();
                alert(data.message);
                if (res.status === 201) {
                    window.location.href = "index.html";
                }
            } catch (error) {
                console.error("Error:", error);
                alert("An error occurred during registration.");
            }
        });
    }

    // Handle Login
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            try {
                const res = await fetch(`${API_URL}/auth/login`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username, password }),
                });
                const data = await res.json();
                if (res.status === 200) {
                    localStorage.setItem("token", data.token);
                    window.location.href = "dashboard.html";
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error("Error:", error);
                alert("An error occurred during login.");
            }
        });
    }

    // Handle Dashboard
    if (dashboard) {
        const token = localStorage.getItem("token");
        if (!token) {
            window.location.href = "index.html";
            return;
        }

        // Decode token to get user role
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userRole = payload.role;

        let protectedRoute = "";
        if (userRole === "admin") {
            protectedRoute = "admin";
        } else if (userRole === "manager") {
            protectedRoute = "manager";
        } else {
            protectedRoute = "user";
        }

        const fetchDashboardData = async () => {
            try {
                const res = await fetch(`${API_URL}/users/${protectedRoute}`, {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                });
                const data = await res.json();
                document.getElementById("message").textContent = data.message;
            } catch (error) {
                console.error("Error:", error);
                document.getElementById("message").textContent = "Error fetching data.";
            }
        };

        fetchDashboardData();
    }

    // Handle Logout
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("token");
            window.location.href = "index.html";
        });
    }
});
