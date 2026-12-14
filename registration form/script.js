
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Registration</title>
</head>
<body>

    <h1>Student Registration Form</h1>

    <form id="registerForm">

        <label>Name:</label>
        <input type="text" id="name" placeholder="Enter your name">

        <br><br>

        <label>Date of Birth:</label>
        <input type="date" id="dob">

        <br><br>

        <label>Email:</label>
        <input type="email" id="email" placeholder="Enter your email">

        <br><br>

        <label>Mobile:</label>
        <input type="text" id="mobile" placeholder="Enter 10-digit mobile number">

        <br><br>

        <label>Gender:</label>
        <select id="gender">
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
        </select>

        <br><br>

        <label>Degree:</label>
        <select id="degree">
            <option value="">Select Degree</option>
            <option value="B.E">B.E</option>
            <option value="B.Tech">B.Tech</option>
            <option value="B.Sc">B.Sc</option>
            <option value="B.Com">B.Com</option>
            <option value="BCA">BCA</option>
        </select>

        <br><br>

        <label>Course:</label>
        <input type="text" id="course" placeholder="Enter your course">

        <br><br>

        <label>Year:</label>
        <select id="year">
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
        </select>

        <br><br>

        <label>College:</label>
        <input type="text" id="college" placeholder="Enter college name">

        <br><br>

        <label>Address:</label>
        <textarea id="address" placeholder="Enter your address"></textarea>

        <br><br>

        <label>Password:</label>
        <input type="password" id="password" placeholder="Enter password">

        <br><br>

        <label>Confirm Password:</label>
        <input type="password" id="confirmPassword" placeholder="Confirm password">

        <br><br>

        <button type="submit">Register</button>

    </form>

    <h3 id="result"></h3>

    <script>

        const form = document.getElementById("registerForm");

        form.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const dob = document.getElementById("dob").value;
            const email = document.getElementById("email").value.trim();
            const mobile = document.getElementById("mobile").value.trim();
            const gender = document.getElementById("gender").value;
            const degree = document.getElementById("degree").value;
            const course = document.getElementById("course").value;
            const year = document.getElementById("year").value;
            const college = document.getElementById("college").value.trim();
            const address = document.getElementById("address").value.trim();
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            const result = document.getElementById("result");

            if (
                name === "" || dob === "" || email === "" ||
                mobile === "" || gender === "" || degree === "" ||
                course === "" || year === "" || college === "" ||
                address === "" || password === "" || confirmPassword === ""
            ) {

                result.style.color = "red";
                result.textContent = "Please fill all the fields.";
                return;

            }

            if (!/^[0-9]{10}$/.test(mobile)) {

                result.style.color = "red";
                result.textContent = "Enter a valid 10-digit mobile number.";
                return;

            }

            if (password.length < 6) {

                result.style.color = "red";
                result.textContent = "Password must contain at least 6 characters.";
                return;

            }

            if (password !== confirmPassword) {

                result.style.color = "red";
                result.textContent = "Passwords do not match.";
                return;

            }

            result.style.color = "green";

            result.textContent =
                "Registration successful! Welcome " + name + "!";

            console.log("Student Name:", name);
            console.log("Degree:", degree);
            console.log("Course:", course);
            console.log("College:", college);

            form.reset();

        });

    </script>

</body>
</html>
