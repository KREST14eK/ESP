function calculate() {

    const region = document.getElementById("region").value;

    // КПД (из твоего проекта)
    const efficiency = {
        tes: 0.40,
        aes: 0.35,
        ges: 0.90,
        vie: 0.20
    };

    // Стоимость (рассчитанная)
    const cost = {
        tes: 1.5,
        aes: 2,
        ges: 1.25,
        vie: 0.75
    };

    // K природы по регионам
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

    let results = {};

    for (let type in efficiency) {
        results[type] = (efficiency[type] * K[region][type]) / cost[type];
    }

    // находим лучший вариант
    let best = Object.keys(results).reduce((a, b) => results[a] > results[b] ? a : b);

    document.getElementById("result").innerText =
        "Лучший вариант: " + best.toUpperCase() +
        " | Значение: " + results[best].toFixed(2);
}