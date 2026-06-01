var kolory = new Array();
kolory['pomarańczowy'] = 'rgb(255, 165, 0)';
kolory['żółty'] = 'rgb(255, 255, 0)';
kolory['fioletowy'] = 'rgb(128, 0, 128)';
for (var klucz in kolory) {
    document.write("Kolor: " + klucz + " ma wartość " + kolory[klucz] + "<br>");
}