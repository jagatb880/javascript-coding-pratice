Logs = [
  "2026-11-19T10:00:01Z GET /api/users 200 12",
  "2026-11-19T10:00:02Z GET /api/users/42 200 8",
  "2026-11-19T10:00:03Z POST /api/login 401 5",
  "2026-11-19T10:00:04Z GET /api/products 200 20",
  "2026-11-19T10:00:05Z GET /favicon.ico 404 1",
  "2026-11-19T10:00:06Z POST /api/orders 201 34",
  "2026-11-19T10:00:07Z GET /api/users 200 11",
  "2026-11-19T10:00:08Z GET /api/orders/7 500 102",
  "2026-11-19T10:00:09Z POST /api/login 200 6",
  "2026-11-19T10:00:10Z GET /api/unknown 404 2",
  "2026-11-19T10:00:11Z DELETE /api/orders/7 204 9",
  "2026-11-19T10:00:12Z GET /api/products 200 18",
];

function countStatusCodes(lines) {
  const counts = {};

  for (line of lines) {
    let status = Number(line.split(" ")[3]);
    counts[status] = (counts[status] || 0) + 1;
  }

  const result = Object.entries(counts)
    .map(([status, count]) => [Number(status), count])
    .sort((a, b) => b[1] - a[1] || a[0] - a[1]);

  result.forEach(([status, count]) => {
    console.log(`${status}:${count}`);
  });

  return result;
}

countStatusCodes(Logs);

// split(" ")[3] extracts the HTTP status code.
// counts[status] counts occurrences of each status code.
// Object.entries() converts the object into an array of pairs.
// map() converts status codes from strings to integers.
// sort() sorts by:
// b[1] - a[1]: Highest count first.
// a[0] - b[0]: Lower status code first when counts match.
// forEach() prints each result.