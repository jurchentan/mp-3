function doAdd(){
    let first = document.getElementById("first").value;
    let second = document.getElementById("second").value;
    let ans = Number(first) + Number(second);

    if(ans < 0){
        document.getElementById("output").style.color = "red";
    }
    else {
        document.getElementById("output").style.color = "black";
    }

    document.getElementById("output").innerHTML = String(ans);
}

function doSub(){
    let first = document.getElementById("first").value;
    let second = document.getElementById("second").value;
    let ans = Number(first) - Number(second);

    if(ans < 0){
        document.getElementById("output").style.color = "red";
    }
    else {
        document.getElementById("output").style.color = "black";
    }

    document.getElementById("output").innerHTML = String(ans);
}

function doMult(){
    let first = document.getElementById("first").value;
    let second = document.getElementById("second").value;
    let ans = Number(first) * Number(second);

    if(ans < 0){
        document.getElementById("output").style.color = "red";
    }
    else {
        document.getElementById("output").style.color = "black";
    }

    document.getElementById("output").innerHTML = String(ans);
}

function doDiv(){
    let first = document.getElementById("first").value;
    let second = document.getElementById("second").value;
    let ans = Number(first) / Number(second);

    if(ans < 0){
        document.getElementById("output").style.color = "red";
    }
    else {
        document.getElementById("output").style.color = "black";
    }

    document.getElementById("output").innerHTML = String(ans);
}

function doPow(){
    let first = document.getElementById("first").value;
    let second = document.getElementById("second").value;

    let x = Number(first);
    let y = Number(second);
    let ans = 1;

    for(let i = 0; i < y; i = i + 1){
        ans = ans * x;
    }

    if(ans < 0){
        document.getElementById("output").style.color = "red";
    }
    else{
        document.getElementById("output").style.color = "black";
    }

    document.getElementById("output").innerHTML = String(ans);
}

function doClr(){
    document.getElementById("first").value = "";
    document.getElementById("second").value = "";

    document.getElementById("output").innerHTML = "";
    document.getElementById("output").style.color = "black";
}