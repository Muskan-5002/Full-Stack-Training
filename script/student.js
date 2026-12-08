
let roll, name, subject1, subject2;
let marks1, marks2, total, average, grade;

function input()
{
    roll = prompt("Enter Roll Number");
    name = prompt("Enter Name");
    subject1 = prompt("Enter Subject 1");
    subject2 = prompt("Enter Subject 2");
    marks1 = Number(prompt("Enter Marks 1"));
    marks2 = Number(prompt("Enter Marks 2"));

    calculate();
}

function calculate()
{
    total = marks1 + marks2;
    average = total / 2;

    if(marks1 < 35 || marks2 < 35 || average < 35)
    {
        grade = "Fail";
    }
    else if(average >= 75 && average <= 100)
    {
        grade = "Distinction";
    }
    else if(average >= 60 && average < 75)
    {
        grade = "A";
    }
    else if(average >= 50 && average < 60)
    {
        grade = "B";
    }
    else if(average >= 35 && average < 50)
    {
        grade = "C";
    }
    else
    {
        grade = "Invalid Marks";
    }

    document.write("Roll Number: " + roll + "<br>");
    document.write("Name: " + name + "<br>");
    document.write("Subject 1: " + subject1 + "<br>");
    document.write("Subject 2: " + subject2 + "<br>");
    document.write("Marks 1: " + marks1 + "<br>");
    document.write("Marks 2: " + marks2 + "<br>");
    document.write("Total: " + total + "<br>");
    document.write("Average: " + average + "<br>");
    document.write("Grade: " + grade);
}

input();
