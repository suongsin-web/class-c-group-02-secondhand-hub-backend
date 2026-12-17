require('dotenv').config();

const app = require('./src/app');
const { verifyDbConnection } = require('./src/config/db');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

verifyDbConnection().catch((err) => {
  console.error('Database startup check failed:', err.message);
});