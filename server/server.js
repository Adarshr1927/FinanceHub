// This is the entry point of our backend server
// It loads environment variables, connects to the database, and starts listening

require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`FinanceHub server running on http://localhost:${PORT}`);
  });
});
