function validarNumero(callback) {
  const valor = document.getElementById("numeroValidar").value;
  const numero = Number(valor);

  if (valor !== "" && !isNaN(numero)) {
    callback(true, numero);
  } else {
    callback(false, valor);
  }
}

function mostrarResultadoValidacion(esValido, valor) {
  const div = document.getElementById("resultadoValidacion");

  if (esValido) {
    div.textContent = `El valor ingresado (${valor}) es un número válido`;
  } else {
    div.textContent = `El valor ingresado (${valor}) NO es un número válido`;
  }
}

function calcular_y_avisar_despues(numero, callback) {
  let suma = 0;

  for (let i = 1; i <= numero; i++) {
    if (i % 2 !== 0) {
      suma += i;
    }
  }

  setTimeout(() => {
    callback(suma);
  }, 5000);
}

function ejecutarImpares() {
  const numero = Number(document.getElementById("numeroImpares").value);
  const div = document.getElementById("resultadoImpares");

  div.textContent = "Calculando... espere 5 segundos";

  calcular_y_avisar_despues(numero, (resultado) => {
    div.textContent = `El valor de la sumatoria es ${resultado}. Este resultado se obtuvo hace 5 segundos`;
  });
}

function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
  let resultado = 0;

  for (let i = 1; i <= numero; i++) {
    resultado += (i * (i + 1)) / 2;
  }

  if (resultado < 1000) {
    callback(numero, resultado);
  } else {
    callback_error(numero, resultado);
  }
}

function ejecutarSucesivas() {
  const numero = Number(document.getElementById("numeroSucesivas").value);
  const div = document.getElementById("resultadoSucesivas");

  calcular_y_avisar_dependiendo(
    numero,
    (num, res) => {
      div.textContent = `Las sumatorias sucesivas de ${num} es ${res}`;
    },
    (num, res) => {
      div.textContent = `Resultado obtenido: ${res}. El número ${num} sobrepasa el objetivo de la función`;
    }
  );
}