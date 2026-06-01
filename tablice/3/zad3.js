var nazwisko = "Kowalski";
var tablicaLiter = new Array();
for (var i = 0; i < nazwisko.length; i++) {
    tablicaLiter[i] = nazwisko.charAt(i);
}
document.write("Nazwisko od tyłu: ");
for (var i = tablicaLiter.length - 1; i >= 0; i--) {
    document.write(tablicaLiter[i]);
}