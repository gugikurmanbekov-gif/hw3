const color = prompt("Введите цвет светофора (red, yellow, green):");
if (color !== null) {
	switch (color.trim().toLowerCase()) {
		case "red":
			alert("Стоп!");
			break;
		case "yellow":
			alert("Приготовься!");
			break;
		case "green":
			alert("Можно ехать!");
			break;
		default:
			alert("Светофор сломался!");
	}
}

