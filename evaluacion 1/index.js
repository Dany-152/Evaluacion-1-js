// JavaScript Evaluation – IF / ELSE Practice

// Topics: variables, data types, operators, comparisons, logical operators


// --------------------------------------------------

// Task 1: Verificación de edad para descuento

// Estás creando un sistema de descuentos.

// - Declara una variable llamada edad.

// - Si la edad es mayor o igual a 60, muestra "Descuento aplicado".

// - De lo contrario, muestra "Sin descuento".

console.log("verificacion de edad para descuento............")
let edad=68;

if(edad>=60){
    console.log("tu aplicas para el descuento");
}else{
    console.log("no aplicas para el descuento");
}
// --------------------------------------------------

// Task 2: Número mayor

// Estás comparando dos números.

// - Declara dos variables llamadas num1 y num2.

// - Si num1 es mayor que num2, muestra "num1 es mayor".

// - De lo contrario, muestra "num2 es mayor o igual".
console.log("comparando dos numeros..............")

let num1=4;
let num2=5;

if(num1>num2){
    console.log(num1+" es mayor");
}else{
    console.log(num2+" es mayor o igual");
}

// --------------------------------------------------

// Task 3: Saldo mínimo

// Estás desarrollando una app bancaria.

// - Declara una variable llamada saldo.

// - Si el saldo es mayor o igual a 50,

// muestra "Transacción aprobada".

// - De lo contrario, muestra "Saldo insuficiente".
console.log("verificador de inventario..............")
let saldo = 40;

if(saldo> 50){
    console.log("transaccion aprobada");
}else{
    console.log("Saldo insuficiente");
}

//----------------------------------------------------
// Task 4: Disponibilidad de producto

// Estás creando un verificador de inventario.

// - Declara una variable llamada stock.

// - Si el stock es mayor que 0,

// muestra "Producto disponible".

// - De lo contrario, muestra "Producto agotado".

console.log("disponibilidad de producto..............");
let stock =17;

if(stock>0){
    console.log("hay productos disponibles");
}else{
    console.log("producto agotado");
}



// --------------------------------------------------

// Task 5: Estado de inicio de sesión

// Estás verificando si un usuario puede acceder a una plataforma.

// - Declara dos variables:

// isLoggedIn (boolean)

// hasSubscription (boolean)

// - Si el usuario ha iniciado sesión Y tiene una suscripción,

// muestra "Acceso permitido".

// - De lo contrario, muestra "Acceso denegado".

console.log("estado de inicio de secion...................");

let isLoggedIn=false;
let hasSubscription=true;

if(isLoggedIn && hasSubscription){
    console.log("acceso permitido");
}else{
    console.log("acceso denegado");
}

// --------------------------------------------------

// Task 6: Weekend Check

// You are building a calendar app.

// - Declare a variable called day.

// - If the day is "Saturday" OR "Sunday",

// display "It's the weekend".

// - Otherwise, display "It's a weekday".
console.log("weekend check............");

let day = "Saturday";

if(day="saturday"||"sunday"){
    console.log("It's weekend");
}else{
    console.log("It's weekday");
}


// --------------------------------------------------

// Task 7: Password Check

// You are coding a login system.

// - Declare a variable called password.

// - Check if the password is equal to "admin123".

// - If it is correct, display "Login successful".

// - Otherwise, display "Incorrect password".

console.log("password................");

let password = "admin123";

if(password==="admin123"){
    console.log("login succesful");
}else{
    console.log("incorrect password");
}

// --------------------------------------------------

// Task 8: Temperature Alert

// You are developing a weather app.

// - Declare a variable called temperature.

// - If the temperature is greater than 30, display "Hot weather".

// - Otherwise, display "Normal weather".
console.log("temperature alert................");

let temperature=38;

if(temperature>=30){
    console.log("hot weather");
}else{
    console.log("normal weather")
}

// --------------------------------------------------

// Task 9: Exam Result

// A student has taken an exam.

// - Declare a variable called score.

// - If the score is greater than or equal to 60, display "Passed".

// - Otherwise, display "Failed".

console.log("Exam results..............");
let score =75;

if(score>=75){
    console.log("Passed, your score is "+ score);
}else{
    console.log("failed, your score is " + score);
}
// --------------------------------------------------

// Task 10: Username Validation

// You are validating a username.

// - Declare a variable called username.

// - If the username is NOT empty (username !== ""),

// display "Username valid".

// - Otherwise, display "Username cannot be empty".

console.log("username validation...........");

let username ="";

if(username !=="" ){
    console.log("username valid");
}else{
    console.log("username cannot be empty");
}

//bye bye bye