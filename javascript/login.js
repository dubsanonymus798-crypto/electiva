 function login() {
            var username = document.getElementById("username").value;
            var password = document.getElementById("password").value;
            var message = document.getElementById("message");

            if (username === "Juan" && password === "1506") {
                window.location.href = "index.html";
            } else {
                message.style.color = "green";
                message.textContent = "Usuario o contraseña incorrectos";
            }
        }
	
	document.addEventListener('contextmenu', function(event) { event.preventDefault();});