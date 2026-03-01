# Actividad Funciones Callback – JavaScript

Este proyecto corresponde a una actividad práctica de aprendizaje orientada al uso de funciones callback en JavaScript, combinadas con manipulación del DOM para mostrar los resultados de forma gráfica en el navegador.

La aplicación está desarrollada utilizando HTML, CSS y JavaScript puro, sin el uso de librerías o frameworks externos.

## Estructura del proyecto

actividad_callbacks_dom  
├── index.html  
├── style.css  
└── script.js  

## Funcionalidades

### 1. Validar número
Permite al usuario ingresar un valor numérico desde un campo de texto.  
La validación se realiza mediante una función que recibe un callback, el cual se ejecuta una vez validado el valor ingresado, mostrando un mensaje en pantalla indicando si el número es válido o no.

### 2. Sumatoria de números impares
Calcula la sumatoria de los números impares comprendidos entre 1 y el número ingresado por el usuario.  
Una vez obtenido el resultado, se espera 5 segundos antes de ejecutar el callback que muestra el mensaje:
“El valor de la sumatoria es N. Este resultado se obtuvo hace 5 segundos”.

### 3. Sumatorias sucesivas
Calcula las sumatorias sucesivas desde 1 hasta el número ingresado por el usuario.  
Si el resultado es inferior a 1000, se ejecuta un callback de éxito que muestra el resultado en pantalla.  
Si el resultado es igual o superior a 1000, se ejecuta un callback de error indicando que el número sobrepasa el objetivo de la función.  
En ambos casos, el resultado obtenido se muestra de forma gráfica.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6)

## Ejecución del proyecto

1. Descargar o clonar el repositorio.
2. Abrir el archivo index.html en un navegador web moderno.
3. Interactuar con los formularios y botones para ejecutar cada ejercicio.

No se requiere instalación de dependencias ni servidor local.

## Objetivo de aprendizaje

El objetivo de esta actividad es reforzar los conceptos de:
- Uso de funciones callback
- Manejo de asincronía con setTimeout
- Separación de lógica y presentación
- Manipulación del DOM para mostrar resultados al usuario

## Autor

Actividad desarrollada como ejercicio práctico de aprendizaje en JavaScript.