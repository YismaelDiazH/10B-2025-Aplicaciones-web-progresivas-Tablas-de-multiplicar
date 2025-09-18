document.addEventListener('DOMContentLoaded', () => {
    const numeroInput = document.getElementById('numero');
    const generarBtn = document.getElementById('generarBtn');
    const resultadoDiv = document.getElementById('resultado');

    // Función principal que genera la tabla usando un callback
    const generarTabla = (numero, callback) => {
        // Validación de datos
        const num = parseInt(numero, 10);
        if (isNaN(num) || !Number.isInteger(num) || num <= 0 || num > 25) {
            resultadoDiv.innerHTML = '<p class="error">Por favor, ingresa un número entero entre 1 y 25.</p>';
            return;
        }
        
        // Limpiamos el contenedor antes de mostrar nuevos resultados
        resultadoDiv.innerHTML = '';
        
        // Llamada al callback con el número validado
        callback(num);
    };

    // Callback: función que se encarga de mostrar la tabla
    const mostrarResultado = (num) => {
        for (let i = 1; i <= num; i++) {
            const item = document.createElement('p');
            item.className = 'tabla-item';
            item.textContent = `${num} x ${i} = ${num * i}`;
            resultadoDiv.appendChild(item);
        }
    };

    // Evento click del botón
    generarBtn.addEventListener('click', () => {
        const numero = numeroInput.value;
        generarTabla(numero, mostrarResultado);
    });
});