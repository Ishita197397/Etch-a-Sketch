let n = prompt('Enter number of rows/columns:');
let box = document.querySelector('.box');

for (let i = 0; i < n; i++) {
    let row = document.createElement('div');
    row.className = 'row';

    for (let j = 0; j < n; j++) {
        let col = document.createElement('div');
        col.className = 'col';
        col.addEventListener('mouseenter', function() {
            col.style.backgroundColor = pickRandomColour();
        });
        row.appendChild(col); 
    }

    box.appendChild(row);      
}

function pickRandomColour(){
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}
