function randomyear() {
    var randn = Math.round(Math.random() * 10000);
    while (randn > 2026) {
        randn = Math.round((Math.random() * 10000) / 2);
    }
    var era = "";
    if (randn < 300) {
        era = "Yayoi";
    } else if (randn >= 300 && randn < 710) {
        era = "Kofun";
    } else if (randn >= 710 && randn < 794) {
        era = "Nara";
    } else if (randn >= 794 && randn < 1185) {
        era = "Heian";
    } else if (randn >= 1185 && randn < 1392) {
        era = "Kamamura";
    } else if (randn >= 1392 && randn < 1573) {
        era = "Muromachi";
    } else if (randn >= 1573 && randn < 1600) {
        era = "Azuchi-Momoyama";
    } else if (randn >= 1600 && randn < 1868) {
        era = "Edo";
    } else if (randn >= 1868 && randn < 1912) {
        era = "Meiji";
    } else if (randn >= 1912 && randn < 1926) {
        era = "Taishô";
    } else if (randn >= 1926 && randn < 1989) {
        era = "Shôwa";
    } else if (randn >= 1989 && randn < 2019) {
        era = "Heisei";
    } else if (randn >= 2019) {
        era = "Reiwa";
    }
    document.getElementsByClassName('year')[0].innerHTML = "Este es el nuevo año aleatorio: " + randn + ". Este año pertenece al periodo " + era + ".";
}

window.onload = function() {
    randomyear();
}

// Páginas del documento
var n = 3;
document.write("Actualmente, este sitio web tiene ", n, " páginas.<br>");

// Puntuación del test
function revise() {
    var points = 0;
    if (document.getElementsByName('pregunta1')[0].value == "1868") {
        points += 2;
    }
    if (document.getElementsByName('pregunta2')[0].checked == true) {
        points += 1;
    }
    if (document.getElementsByName('pregunta2')[1].checked == true) {
        points += 1;
    }
    if (document.getElementsByName('pregunta2')[4].checked == true) {
        points += 1;
    }
    if (document.getElementsByName('pregunta2')[2].checked == true || document.getElementsByName('pregunta2')[3].checked == true) {
        points -= 1;
    }
    if (document.getElementsByName('pregunta4')[1].checked == true) {
        points += 2;
    }
    if (document.getElementsByName('pregunta5')[0].value == "showa") {
        points += 2;
    }
    if (document. getElementsByName('pregunta6')[3].checked == true) {
        points += 1
    }
    document.getElementById('points').innerHTML = points + "/10";
}

// Nombre de usuario
function givename() {
    var name = prompt("Introduce el nombre para que te identifiquemos en la web: ");
    if (name != null) {
        document.getElementsByClassName('user')[0].innerHTML = "Bienvenid@, " + name;
    }
}


// Pedir geolocalización
function success(position) {
    alert(position);
}

navigator.geolocation.getCurrentPosition(success);

// Continuar comprobando la localización
function success(position) {
    const { coords } = position;
    console.log('Latitude data: ' + coords.latitude);
    console.log('Longitude data: ' + coords.longitude);
}

navigator.geolocation.watchPosition(success);
