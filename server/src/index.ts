import dotenv from "dotenv";
import app from "./app.js";
import { connectDb } from "./config/db.js";

dotenv.config();

// TODO(ST001): read PORT, MONGO_URI from env.
const PORT = process.env.PORT || 5000;

async function start() {
  // TODO(ST001): connect to Mongo before starting server.
  await connectDb();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on port ${PORT}`);
  });
}
start().catch(console.error);
