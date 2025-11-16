const db = require('./db');

db.run("UPDATE users SET role='admin' WHERE email='admin@example.com'", [], (err) => {
  if (err) console.log("Error:", err);
  else console.log("User updated to admin!");
});
