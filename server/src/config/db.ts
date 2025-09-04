import mongoose from "mongoose";

export async function connectDb() {
  // TODO(ST001): implement mongoose connect using MONGO_URI from env.
  // TODO: handle connection events/logging.
  
  // Temporary implementation to prevent startup crash
  console.log("Database connection skipped for scaffolding - TODO ST001");
  return Promise.resolve();
}
