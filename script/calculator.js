var a, b;

function input()
{
    a = parseInt(prompt("Enter first number"));
    b = parseInt(prompt("Enter second number"));
}

function addition()
{
    return a + b;
}

function subtraction()
{
    return a - b;
}

function multiplication()
{
    return a * b;
}

function division()
{
    return a / b;
}

input();

var op = prompt("Enter operation (+, -, *, /)");
var ans;

switch(op)
{
    case "+":
        ans = addition();
        break;

    case "-":
        ans = subtraction();
        break;

    case "*":
        ans = multiplication();
        break;

    case "/":
        ans = division();
        break;

    default:
        ans = "Invalid operation";
}

document.write("Result = " + ans);
