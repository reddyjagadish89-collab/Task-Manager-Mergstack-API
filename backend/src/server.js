import 'dotenv/config'; // This loads the .env immediately before anything else
import connectDB from "../config/db.js";
import app from "./app.js";

// Now connect to the DB
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
