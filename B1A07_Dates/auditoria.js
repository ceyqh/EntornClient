let datesProva = "15/06/2024;31/12/1999;29/02/2024;07/03/1950;23/11/2008;01/01/1900;31/04/2023;14/07/2015;02/02/2020;30/09/1987;18/05/1973;25/12/2000;11/11/1918;04/08/1962;29/02/2023;09/10/1995;22/06/2030;13/09/1945;28/02/2021;05/05/1905;17/04/1980;30/06/2002;12/12/1932;26/10/2010;08/03/1978;19/07/1958;31/12/2099;01/01/2000;15/08/1968;23/03/1993;07/07/1912;21/09/2005;10/10/1940;28/01/2025;16/11/1985;03/03/1937;24/12/2019;13/02/1970;05/09/1955;20/04/2088;11/06/1991;29/11/1965;02/12/2003;08/08/1928;17/10/2017;26/02/1948;30/09/1987;14/03/1996;01/07/2043;09/09/1952;32/01/2020;15/13/2018;31/02/2024;00/05/2011;25/00/1999;10/06/20A5;05/04/1899;12/07/2100;07/08/20012;18/09/1977;29/02/1900;22/11/1960;03/06/2001;30/04/2021;16/02/1935;27/07/1982;06/01/2014;14/08/1949;19/12/2007;24/05/1930;02/10/1975;28/03/1998;11/09/2056;23/06/1922;05/12/1967;31/07/2009;17/01/1943;08/04/2022;29/10/1988;13/03/1959;26/08/2016;04/02/1939;20/07/1994;15/11/2060;01/06/1925;09/02/2010;22/12/1953;30/03/2045;18/08/1983;07/05/1966;25/09/2004;12/01/1931;03/11/2018;27/04/1979;10/07/2052;21/06/1941;29/12/1997;05/08/1927;16/05/2033;02/04/1956;24/09/2026;31/12/1910;14/02/2000;20/11/1980;28/06/2049;07/10/1938;19/03/2012;30/08/1990";

const datesValides = [];
const datesInvalides = [];

datesProva = datesProva.split(";");
console.log("QUANTITAT DE DADES: " + datesProva.length);

for (let i = 0; i < datesProva.length; i++) {
    const comprovarData = datesProva[i].search(/^([0-9]{2})\/([0-9]{2})\/([0-9]{4})$/);

    if (comprovarData == -1) {
        datesInvalides.push(datesProva[i]);
    }
    else {
        let dataEuropea = datesProva[i].split("/");
        [dataEuropea[0], dataEuropea[1]] = [dataEuropea[1], dataEuropea[0]];
        dataEuropea = dataEuropea.join("/");

        const dataEntrada = new Date(dataEuropea);

        if (dataEntrada == "Invalid Date") {
            datesInvalides.push(datesProva[i]);
        }
        else if (dataEntrada.getFullYear() < 1900 || dataEntrada.getFullYear() > 2099) {
            datesInvalides.push(datesProva[i]);
        }
        else {
            datesValides.push(datesProva[i]);
        }
    }
}

console.log("");

console.log("DATES VÀLIDES: " + datesValides.length);
datesValides.forEach(e => {
    console.log("> " + e)
});

console.log("");

console.log("DATES INVÀLIDES: " + datesInvalides.length);
datesInvalides.forEach(e => {
    console.log("> " + e)
});

