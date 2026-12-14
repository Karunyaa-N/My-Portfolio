
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio JavaScript</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }

        .navbar {
            display: flex;
            gap: 20px;
            align-items: center;
        }

        #navLinks {
            display: flex;
            gap: 20px;
        }

        #menuBtn {
            display: none;
        }

        form {
            margin-top: 30px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 300px;
        }

        input, textarea, button {
            padding: 10px;
        }

        @media (max-width: 600px) {
            #menuBtn {
                display: block;
            }

            #navLinks {
                display: none;
                flex-direction: column;
            }

            #navLinks.active {
                display: flex;
            }
        }
    </style>
</head>

<body>

    <h1>My Portfolio</h1>

    <!-- Navigation Menu -->
    <div class="navbar">

        <button id="menuBtn">☰</button>

        <div id="navLinks">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
        </div>

    </div>

    <h2 id="home">Home</h2>
    <p>Welcome to my portfolio!</p>

    <h2 id="about">About</h2>
    <p>This is my about section.</p>

    <!-- Contact Form -->
    <h2 id="contact">Contact Me</h2>

    <form id="contactForm">

        <input type="text" id="name" placeholder="Enter your name">

        <input type="email" id="email" placeholder="Enter your email">

        <textarea id="message" placeholder="Enter your message"></textarea>

        <button type="submit">Send Message</button>

    </form>

    <script>

        const menuBtn = document.getElementById("menuBtn");

        const navLinks = document.getElementById("navLinks");

        if (menuBtn && navLinks) {

            menuBtn.addEventListener("click", function () {

                navLinks.classList.toggle("active");

                if (navLinks.classList.contains("active")) {

                    menuBtn.textContent = "✕";

                } else {

                    menuBtn.textContent = "☰";

                }

            });

        }


        const navItems = document.querySelectorAll(".navbar a");

        navItems.forEach(function (link) {

            link.addEventListener("click", function () {

                if (navLinks && menuBtn) {

                    navLinks.classList.remove("active");

                    menuBtn.textContent = "☰";

                }

            });

        });


        const contactForm = document.getElementById("contactForm");

        if (contactForm) {

            contactForm.addEventListener("submit", function (event) {

                event.preventDefault();

                const name = document.getElementById("name").value.trim();

                const email = document.getElementById("email").value.trim();

                const message = document.getElementById("message").value.trim();


                if (!name || !email || !message) {

                    alert("Please fill in all the fields!");

                    return;

                }


                const receiver = "karunyaa@gmail.com";

                const subject = "Message from Portfolio";

                const body =
                    "Hello Karunyaa,\n\n" +
                    "Name: " + name + "\n" +
                    "Email: " + email + "\n" +
                    "Message: " + message;


                const mailLink =
                    "mailto:" + receiver +
                    "?subject=" + encodeURIComponent(subject) +
                    "&body=" + encodeURIComponent(body);


                window.location.href = mailLink;

            });

        }

    </script>

</body>
</html>
