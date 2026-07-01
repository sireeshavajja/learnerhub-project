console.log("Register Page Loaded");

async function register() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const msg = document.getElementById("msg");

    if (!name || !email || !password) {

        msg.style.color = "yellow";
        msg.innerHTML = "Please fill all fields.";

        return;

    }

    try {

        const response = await fetch("/api/register", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                name,
                email,
                password

            })

        });

        const data = await response.json();

        if (response.ok) {

            msg.style.color = "#7CFC00";
            msg.innerHTML = "Registration Successful! Redirecting to Login...";

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);

        } else {

            msg.style.color = "red";
            msg.innerHTML = data.message;

        }

    }

    catch (error) {

        msg.style.color = "red";
        msg.innerHTML = "Server Error.";

    }

}