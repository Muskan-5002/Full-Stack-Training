
var a = [];

function input()
{
    for(var i = 0; i < 10; i++)
    {
        a[i] = parseInt(prompt("Enter number"));
    }
}

function maximum()
{
    var max = a[0];

    for(var i = 1; i < 10; i++)
    {
        if(a[i] > max)
        {
            max = a[i];
        }
    }

    return max;
}

function minimum()
{
    var min = a[0];

    for(var i = 1; i < 10; i++)
    {
        if(a[i] < min)
        {
            min = a[i];
        }
    }

    return min;
}

input();

document.write("Maximum Number = " + maximum());
document.write("<br>Minimum Number = " + minimum());
