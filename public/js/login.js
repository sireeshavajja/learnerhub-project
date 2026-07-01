async function loginUser() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("msg");

    if (!email || !password) {
        msg.style.color = "yellow";
        msg.innerHTML = "Please enter email and password.";
        return;
    }

    try {

        const response = await fetch("/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("token", data.token);
            localStorage.setItem("name", data.name);

            msg.style.color = "#7CFC00";
            msg.innerHTML = "Login Successful! Redirecting...";

            setTimeout(() => {

                window.location.href = "index.html";

            }, 1000);

        } else {

            msg.style.color = "red";
            msg.innerHTML = data.message;

        }

    } catch (error) {

        msg.style.color = "red";
        msg.innerHTML = "Server not responding.";

    }

}