
import express from 'express';
import { getDbPool } from '../utils/db';
import sql from 'mssql';

const app = express();
app.use(express.json());
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Customer API is running',
  });
});

app.listen(3000, '127.0.0.1', () => {
  console.log('Customer API running at http://127.0.0.1:3000');
});

app.post('/api/customers', async (req, res) => {
  try {
    const { customerName, email, city } = req.body;

    if (!customerName || !email || !city) {
      return res.status(400).json({
        message: 'customerName, email and city are required',
      });
    }

    const pool = await getDbPool();

    const result = await pool.request()
      .input('name', sql.VarChar(100), customerName)
      .input('email', sql.VarChar(150), email)
      .input('city', sql.VarChar(100), city)
      .query(`
        INSERT INTO dbo.Customers (CustomerName, Email, City)
        OUTPUT INSERTED.CustomerID, INSERTED.CustomerName,
               INSERTED.Email, INSERTED.City
        VALUES (@name, @email, @city);
      `);

    const inserted = result.recordset[0];

    return res.status(201).json({
      message: 'Customer created successfully',
      customer: {
        customerId: inserted.CustomerID,
        customerName: inserted.CustomerName,
        email: inserted.Email,
        city: inserted.City,
      },
    });
  } catch (error: any) {
  console.error('SQL Error:', {
    message: error.message,
    number: error.number,
    code: error.code,
    originalNumber: error.originalError?.info?.number,
  });

  // Extract SQL Server error number
  const sqlErrorNumber =
    error.number ??
    error.originalError?.info?.number ??
    error.precedingErrors?.[0]?.number;

  // Duplicate email errors
  if (sqlErrorNumber === 2627 || sqlErrorNumber === 2601) {
    return res.status(409).json({
      message: 'Email already exists',
    });
  }

  return res.status(500).json({
    message: 'Failed to create customer',
  });
  }
});
// Start the API server
// app.listen(3000, '127.0.0.1', () => {
//   console.log('Customer API running at http://127.0.0.1:3000');
// });
