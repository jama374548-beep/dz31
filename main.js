
let input = prompt("Введите количество квадратов:");


function getRandomColor() {
    let letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

if (input === null || input.trim() === "") {
    alert("данные не корректны введите цифры");
} else {
    let count = Number(input);
    if (isNaN(count)) {
        alert("данные не корректны введите цифры");
    } 
    else if (count <= 0) {
        alert("введите больше 0");
    } 
    else {
      
        if (count > 15) {
            count = 15;
        }

       
        let container = document.getElementById("container");
        for (let i = 1; i <= count; i++) {
            let box = document.createElement("div");
            box.className = "box";
            box.style.backgroundColor = getRandomColor();
            box.innerText = i;
            container.appendChild(box);
        }
    }
}