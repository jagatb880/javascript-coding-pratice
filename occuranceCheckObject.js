fruits_obj = [
  {
    id: 1,
    name: ["Orange", "Kiwi", "Apple"],
  },
  {
    id: 2,
    name: ["Cherry", "Kiwi", ""],
  },
  {
    id: 3,
    name: ["Orange", "Kiwi", "Amrut"],
  },
];

fruits_count = {};
for (const fruits of fruits_obj) {
  for (const fruit of fruits["name"]) {
    if (fruits_count[fruit]) {
      fruits_count[fruit] += 1;
    } else {
      fruits_count[fruit] = 1;
    }
    // fruits_count[fruit] = (fruits_count[fruit] || 0) + 1;
  }
}

console.log(fruits_count);