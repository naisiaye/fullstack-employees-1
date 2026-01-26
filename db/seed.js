import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  for (let i = 0; i <= 10; i++) {
    const employee = {
      name: "Full StackEmployee " + i,
      birthday: "1990-10-01",
      salary: Math.floor(Math.random() * 500000),
    };
    console.log(employee);
    await createEmployee(employee);
  }
}
