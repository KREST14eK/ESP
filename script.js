function start() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("app").style.display = "block";
}

function calculate() {

    const region = document.getElementById("region").value;

    const efficiency = {
        tes: 0.40,
        aes: 0.35,
        ges: 0.90,
        vie: 0.20
    };

    const cost = {
        tes: 1.5,
        aes: 2,
        ges: 1.25,
        vie: 0.75
    };

    const K = {
        usa: { tes: 0.7, aes: 0.8, ges: 0.7, vie: 0.8 },
        russia: { tes: 0.7, aes: 0.7, ges: 0.9, vie: 0.5 },
        europe: { tes: 0.6, aes: 0.7, ges: 0.6, vie: 0.8 },
        asia: { tes: 0.7, aes: 0.6, ges: 0.6, vie: 0.7 },
        africa: { tes: 0.6, aes: 0.5, ges: 0.7, vie: 0.9 },
        south_america: { tes: 0.6, aes: 0.5, ges: 0.95, vie: 0.7 },
        north_america: { tes: 0.7, aes: 0.8, ges: 0.8, vie: 0.8 },
        australia: { tes: 0.6, aes: 0.5, ges: 0.5, vie: 0.9 }
    };

    const realUsage = {
        australia: "На практике используется ВИЭ, так как мало рек, но много солнца и ветра.",
        usa: "Используется энергомикс: ВИЭ + АЭС + ТЭС для стабильности.",
        russia: "Основу составляют ГЭС и АЭС, но также используется ТЭС.",
        europe: "Основной упор на ВИЭ, дополнительно используется АЭС.",
        asia: "Используются все типы станций из-за разнообразных условий.",
        africa: "Часто используются ВИЭ из-за солнечного климата.",
        south_america: "Основной источник — ГЭС благодаря большому количеству рек.",
        north_america: "Используется энергомикс: ГЭС, АЭС и ВИЭ.",
    };

    let results = {};

    for (let type in efficiency) {
        results[type] = (efficiency[type] * K[region][type]) / cost[type];
    }

    const names = {
        tes: "ТЭС",
        aes: "АЭС",
        ges: "ГЭС",
        vie: "ВИЭ"
    };

    // сортировка по эффективности
    let sorted = Object.entries(results).sort((a, b) => b[1] - a[1]);

    let output = "<h2>Результаты модели:</h2>";

    sorted.forEach(item => {
        output += `${names[item[0]]}: ${item[1].toFixed(2)} <br>`;
    });

    output += "<br><b>Лидер по модели: " + names[sorted[0][0]] + "</b><br>";

    output += "<br><h3>Реальное применение:</h3>";
    output += realUsage[region];

    document.getElementById("output").innerHTML = output;
}
