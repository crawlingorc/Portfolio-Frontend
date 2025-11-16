const display = document.getElementById("display");

function clearAll() {
    display.innerHTML = "";
}

function pressed(n) {
    display.innerHTML += n;
}  
function calculate() {
    let calculo = display.innerHTML;
    display.innerHTML = eval(calculo);
}

function backspace() {
    display.innerHTML = display.innerHTML.slice(0, -1);
}
document.addEventListener("DOMContentLoaded", function() {
    const todosButtons = document.querySelectorAll("button");
    todosButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const originalBackgroundColor = button.style.backgroundColor;
            this.style.backgroundColor = "red";

            setTimeout(() => {
                this.style.backgroundColor = originalBackgroundColor;
            }, 200);
        });
    });
});

document.addEventListener("keydown", function(event) {
    const key = event.key;
    if (key === "Enter") {
        calculate();
    } else if (key === "Backspace") {
        backspace();
    } else if (key.length === 1) {
        pressed(key);
    }
});