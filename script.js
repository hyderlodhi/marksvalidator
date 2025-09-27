var username = prompt("Enter your username.")
if (username == "" || !isNaN(username)) {
    alert("Kindly enter a valid username")
}
else {
    var fatherName = prompt("Enter your father's name.")
    if (fatherName == "" || !isNaN(fatherName)) {
        alert("Kindly enter a valid father's name")
    }
    else {
        var institute = prompt("Kindly enter the name of your institute.")
        if (institute == "" || !isNaN(institute)) {
            alert("Kindly enter a valid institute name")
        }
        else {
            var studentClass = +prompt("Enter your class.")
            if (isNaN(studentClass)) {
                alert("Class should be a number.");
            }
            else if (studentClass < 12) {
                alert("Your result is not available");
            }
            else if (studentClass > 12) {
                alert("Your result is not available");
            }
            else if (studentClass == 12) {
                var rollNumber = +prompt("Enter your roll number.")
                if (isNaN(rollNumber)) {
                    alert("Roll number should be a number.");
                }
                else {
                    var year = +prompt("Enter your passing year.")
                    if (isNaN(year) || year < 2000 || year > 2024) {
                        alert("Please enter a valid year between 2000 and 2024.");
                    }
                    else {
                        var englishMarks = +prompt("What are your marks in English?");
                        if (isNaN(englishMarks) || englishMarks < 0 || englishMarks > 100) {
                            alert("Please enter valid marks between 0 and 100.");
                        }
                        else {
                            var mathMarks = +prompt("What are your marks in maths?");
                            if (isNaN(mathMarks) || mathMarks < 0 || mathMarks > 100) {
                                alert("Please enter valid marks between 0 and 100.");
                            }
                            else if (mathMarks >= 0 && mathMarks <= 100) {
                                var urduMarks = +prompt("What are your marks in Urdu?");
                                if (isNaN(urduMarks) || urduMarks < 0 || urduMarks > 100) {
                                    alert("Please enter valid marks between 0 and 100.");
                                }
                                else if (urduMarks >= 0 && urduMarks <= 100) {
                                    var scienceMarks = +prompt("What are your marks in Science?");
                                    if (isNaN(scienceMarks) || scienceMarks < 0 || scienceMarks > 100) {
                                        alert("Please enter valid marks between 0 and 100.");
                                    }
                                    else if (scienceMarks >= 0 && scienceMarks <= 100) {
                                        var compMarks = +prompt("What are your marks in Computer?");
                                        if (isNaN(compMarks) || compMarks < 0 || compMarks > 100) {
                                            alert("Please enter valid marks between 0 and 100.");
                                        }
                                        else if (compMarks >= 0 && compMarks <= 100) {
                                            var socialStudies = +prompt("What are your marks in Social Studies?")
                                            if (isNaN(socialStudies) || socialStudies < 0 || socialStudies > 100) {
                                                alert("Please enter valid marks between 0 and 100.");
                                            }
                                            else if (socialStudies >= 0 && socialStudies <= 100) {
                                                var obtainedMarks = englishMarks + mathMarks + urduMarks + scienceMarks + socialStudies + compMarks;
                                                var totalMarks = 600;
                                                var percentage = (obtainedMarks / totalMarks) * 100;
                                                var grade;
                                            }
                                            if (percentage >= 80) {
                                                grade = "A1";
                                            }
                                            else if (percentage >= 70) {
                                                grade = "A";
                                            }
                                            else if (percentage >= 60) {
                                                grade = "B";
                                            }
                                            else if (percentage >= 50) {
                                                grade = "C";
                                            }
                                            else if (percentage >= 40) {
                                                grade = "D";
                                            }
                                            else {
                                                grade = "Failed";
                                            }
                                            // document.writeln("<br>" + "Username: " + username)
                                            // document.writeln("<br>" + "Father Name: " + fatherName)
                                            // document.writeln("<br>" + "Passing year: " + year)
                                            // document.writeln("<br>" + "Roll Number: " + rollNumber)
                                            // document.writeln("<br>" + "institute: " + institute)
                                            // document.writeln("<br>" + "Class" + studentClass)
                                            // document.writeln("<br>" + "English Marks:" + englishMarks)
                                            // document.writeln("<br>" + "Urdu Marks:" + urduMarks)
                                            // document.writeln("<br>" + "Math Marks: " + mathMarks)
                                            // document.writeln("<br>" + "Science Marks: " + scienceMarks)
                                            // document.writeln("<br>" + "Social Studies: " + socialStudies)
                                            // document.writeln("<br>" + "Computer Marks: " + compMarks)
                                            // document.writeln("<br>" + "Grade: " + grade)
                                            // document.writeln("<br>" + "Your total marks are: " + totalMarks)
                                            // document.writeln("<br>" + "Your obtained marks are: " + obtainedMarks)
                                            // document.writeln("<br>" + "Your parcentage is : " + percentage + "%")

                                            document.writeln(`
    
      <div class="main">
        <h1>FEDRAL BOARD OF INTERMEDIATE AND SECONDARY EDUCATION</h1>
        <div class="info">
            <div class="details">
                <p>Serial Number: <span>12568</span></p>
                <p>Roll Number: <span>${rollNumber}</span></p>
                <p>Group: <span>Science</span></p>
            </div>
            <div class="img">
                <img src="https://img.freepik.com/premium-vector/joyful-student-celebrating-academic-success-educational-concept-illustration_1263357-35243.jpg?semt=ais_hybrid&w=740&q=80"
                    alt="">
            </div>
        </div>
        <div class="title">
            <h2>HIGHER SECONDARY SCHOOL CERTIFICATE EXAMINATION</h2>
        </div>
        <div class="data">
            <p>Certified that <span>${username}</span>
                <br>
                Son/Daughter of <span>${fatherName}</span>
                <br>
                Passed the Higher Secondary School Certificate Examination with <span>${grade}</span> Grade in
                <span>${year}</span>
                <br>
                from <span>${institute}</span>
                <br>
                with the following subjects and marks:
            </p>
        </div>
        <div class="table">
            <table border="1" cellspacing="2" cellpadding="30">
                <tr>
                    <th>Subjects</th>
                    <th>Max Marks</th>
                    <th>Marks Obtained</th>
                </tr>
                <tr>
                    <td>English</td>
                    <td>100</td>
                    <td>${englishMarks}</td>
                </tr>
                <tr>
                    <td>Urdu</td>
                    <td>100</td>
                    <td>${urduMarks}</td>
                </tr>
                <tr>
                    <td>Maths</td>
                    <td>100</td>
                    <td>${mathMarks}</td>
                </tr>
                <tr>
                    <td>Science</td>
                    <td>100</td>
                    <td>${scienceMarks}</td>
                </tr>
                <tr>
                    <td>Computer</td>
                    <td>100</td>
                    <td>${compMarks}</td>
                </tr>
                <tr>
                    <td>Social Studies</td>
                    <td>100</td>
                    <td>${socialStudies}</td>
                </tr>
                <tr>
                    <th>Total Marks</th>
                    <th>600</th>
                    <th>${obtainedMarks}</th>
                </tr>
            </table>
        </div>
       <div class="more">
    <div class="first">
        Total Marks Obtained:
    </div>
    <div>
        <p><span>${obtainedMarks}</span>/600 </p>
        <p>Percentage: <span>${percentage.toFixed(2)}%</span></p>
        <p>The candidate has cleared the compartment and placed in Grade ${grade}</p>
        <p>He/She has passed the examination in single attempt.</p>
    </div>
</div>

        <div class="footer">
            <div class="left">
                <p>Date: <span>September 28, ${year}</span></p>
                <p>Note: Error/Omissions excepted</p>
                <p><img src="https://pngimg.com/d/barcode_PNG7.png" width="220" alt="" srcset=""></p>
            </div>
            <div class="right">
                <p><img src="https://upload.wikimedia.org/wikipedia/commons/2/27/Narf_signature.png" width="150" alt=""></p>
                <p>Controller of Examinations</p>
            </div>
        </div>
    </div>
    `)

                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}