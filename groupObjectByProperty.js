const users = [
  { name: "John", role: "admin" },
  { name: "Sam", role: "user" },
  { name: "Peter", role: "admin" },
  { name: "David", role: "user" },
  { name: "Alex", role: "manager" },
];

const result = {};

for (user of users) {
  if (!result[user["role"]]) {
    result[user["role"]] = [];
  }

  result[user.role].push(user.name);
}

console.log(result);

// {
//   admin: [ 'John', 'Peter' ],
//   user: [ 'Sam', 'David' ],
//   manager: [ 'Alex' ]
// }