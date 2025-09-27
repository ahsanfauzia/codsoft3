let display = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');
let buttonArray = Array.from(buttons);
let string = '';

buttonArray.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const value = e.target.innerHTML;

        if (value === 'DEL') {
            string = string.slice(0, -1);
            display.value = string;
        } else if (value === 'AC') {
            string = '';
            display.value = string;
        } else if (value === '=') {
            try {
                string = eval(string);
                display.value = string;
            } catch {
                display.value = "Error";
                string = '';
            }
        } else {
            string += value;
            display.value = string;
        }
    });
});

