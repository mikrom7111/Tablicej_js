var liczby = new Array();
var suma = 0;
for (var i = 0; i < 10; i++) {
    liczby[i] = 100 + i;
}
for (var i = 0; i < liczby.length; i++) {
    suma += liczby[i];
}
var srednia = suma / liczby.length;
document.write("Suma: " + suma + "<br>");
document.write("Średnia: " + srednia + "<br>");