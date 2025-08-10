// use of wood and others
function woodQuantity(chair, table, bed) {
    const perChairwood = 3;
    const perTablewood = 10;
    const perBedwood = 50;

    const chairTotalWood = chair * perChairwood;
    const tableTotalWood = table * perTablewood;
    const bedTotalWood = bed * perBedwood;

    const totalWood = chairTotalWood + tableTotalWood + bedTotalWood;
    return totalWood;
}

const wood = woodQuantity(0, 0, 1);
console.log('Wood needed:', wood);
