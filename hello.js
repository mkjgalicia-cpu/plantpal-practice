console.log("PlantPal");

const plants = ["Monstera", "Snake Plant", "Fiddle Leaf Fig"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Basil", moisture: 28 },
  { name: "Aloe Vera", moisture: 18 },
  { name: "Fern", moisture: 45 },
];

// The part that I fixed is the ">" since it return to less moisture what needed in the plants.
// So the changed is "<" so it return to the correct needed to the plants.

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these Plants:", needsWater(readings).map((p) => p.name));