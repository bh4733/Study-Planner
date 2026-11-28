import { userDB } from "./database.js";

// Runs after `npm install`. Fills an empty database with the test accounts
// and sample tasks, but leaves an existing database alone so reinstalling
// never wipes anyone's tasks. Use `npm run seed` to reset the data on purpose.
const userCount = await userDB.count({});

if (userCount === 0) {
  await import("./seed.js");
} else {
  console.log("Database already has data, so the sample data was not added.");
}
