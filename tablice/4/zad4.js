var macierz = new Array(5);
var licznik = 10;
for (var i = 0; i < 5; i++) {
    macierz[i] = new Array(5);
    for (var j = 0; j < 5; j++) {
        macierz[i][j] = licznik;
        licznik++;
    }
}
document.write("<table border='1'>");
for (var i = 0; i < 5; i++) {
    document.write("<tr>");
    for (var j = 0; j < 5; j++) {
        document.write("<td>" + macierz[i][j] + "</td>");
    }
    document.write("</tr>");
}
document.write("</table>");