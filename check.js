const Database = require("better-sqlite3");
const db = new Database(".tmp/data.db");

console.log(
  "pages_cmps count:",
  db.prepare("SELECT COUNT(*) as c FROM pages_cmps").get(),
);
console.log(
  "pages_cmps sample:",
  JSON.stringify(
    db.prepare("SELECT * FROM pages_cmps LIMIT 10").all(),
    null,
    2,
  ),
);
console.log(
  "pages sample:",
  JSON.stringify(
    db.prepare("SELECT id, slug, document_id FROM pages LIMIT 10").all(),
    null,
    2,
  ),
);
