function user() {

    let name = document.getElementById("Input").value;
    if (name == " ") {
        alert("Please Enter Your Name:");
        return;
    }

    document.getElementById('greet').innerText = "Hello, " + name;
    userName = true;
}


function diffColor(element) {

    if (userName === false) return;

    let color = element.innerText.toLowerCase().trim();

    element.style.backgroundColor = color;

    if (color == 'yellow') element.style.color = 'black';
    else {
        element.style.color = "white";
    }
}
