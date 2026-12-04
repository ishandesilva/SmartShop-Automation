
import { test, expect } from '@playwright/test';
import sql from 'mssql';
import { getDbPool, closeDbPool } from '../utils/db';

test.describe('SQL Server Database Tests', () => {

  test.afterAll(async () => {
    await closeDbPool();
  });

  test('DB-001: Verify customer records exist', async () => {

    const pool = await getDbPool();

    const result = await pool.request().query(`
      SELECT
        CustomerID,
        CustomerName,
        Email,
        City,
        IsActive
      FROM dbo.Customers
      ORDER BY CustomerID
    `);

    expect(result.recordset).toHaveLength(3);

    expect(result.recordset[0].CustomerName)
      .toBe('John Smith');

    expect(result.recordset[0].Email)
      .toBe('john@example.com');

    expect(result.recordset[0].City)
      .toBe('Colombo');

    console.log('Database validation successful!');
  });

  test('DB-002: Verify active customer count', async () => {
       const pool = await getDbPool();
       
    const result = await pool.request().query(`
      SELECT COUNT(*) AS ActiveCustomerCount
      FROM dbo.Customers
      WHERE IsActive = 1
    `);
      
    expect(result.recordset[0].ActiveCustomerCount).toBe(3);

   });

   test('DB-003: Search customer by email', async () => {
  const pool = await getDbPool();

  const customerEmail = 'john@example.com';

  const result = await pool.request()
    .input('email', sql.VarChar(150), customerEmail)
    .query(`
      SELECT CustomerID, CustomerName, Email, City
      FROM dbo.Customers
      WHERE Email = @email
    `);

  expect(result.recordset).toHaveLength(1);
  expect(result.recordset[0].CustomerName).toBe('John Smith');
  expect(result.recordset[0].Email).toBe(customerEmail);
   });

   test('DB-004: Verify non-existent customer', async () => {
  const pool = await getDbPool();

  const customerEmail = 'nonexistent@example.com';

  const result = await pool.request()
    .input('email', sql.VarChar(150), customerEmail)
    .query(`
      SELECT CustomerID, CustomerName, Email, City
      FROM dbo.Customers
      WHERE Email = @email
    `);
  expect(result.recordset).toHaveLength(0);
  });


test('DB-005: Verify duplicate email is rejected', async () => {
  const pool = await getDbPool();

  await expect(
    pool.request()
      .input('name', sql.VarChar(100), 'Duplicate Customer')
      .input('email', sql.VarChar(150), 'john@example.com')
      .input('city', sql.VarChar(100), 'Colombo')
      .query(`
        INSERT INTO dbo.Customers
          (CustomerName, Email, City)
        VALUES
          (@name, @email, @city)
      `)
  ).rejects.toThrow();

  // Confirm original record still exists only once
  const result = await pool.request()
    .input('email', sql.VarChar(150), 'john@example.com')
    .query(`
      SELECT COUNT(*) AS Total
      FROM dbo.Customers
      WHERE Email = @email
    `);

  expect(result.recordset[0].Total).toBe(1);
  });

  
test('DB-006: Insert customer and validate database record', async () => {
  const pool = await getDbPool();
  const transaction = new sql.Transaction(pool);

  const testEmail = `insert_test_${Date.now()}@example.com`;

  await transaction.begin();

  try {
    const insertResult = await transaction.request()
      .input('name', sql.VarChar(100), 'Automation Test Customer')
      .input('email', sql.VarChar(150), testEmail)
      .input('city', sql.VarChar(100), 'Colombo')
      .query(`
        INSERT INTO dbo.Customers (CustomerName, Email, City)
        OUTPUT INSERTED.CustomerID, INSERTED.CustomerName,
               INSERTED.Email, INSERTED.City
        VALUES (@name, @email, @city);
      `);

    // Verify INSERT response
    expect(insertResult.recordset).toHaveLength(1);
    expect(insertResult.recordset[0].Email).toBe(testEmail);

    // Verify the record exists in the database
    const selectResult = await transaction.request()
      .input('email', sql.VarChar(150), testEmail)
      .query(`
        SELECT CustomerID, CustomerName, Email, City
        FROM dbo.Customers
        WHERE Email = @email;
      `);

    expect(selectResult.recordset).toHaveLength(1);                                                                                                                                                                                                                                                                                         
    expect(selectResult.recordset[0].CustomerName)
      .toBe('Automation Test Customer');

    console.log('INSERT and database verification successful!');
  } finally {
    // Roll back test data, even if an assertion fails
    await transaction.rollback();
  }
 });

 test('DB-007: Update customer city and verify changes', async () => {
  const pool = await getDbPool();
  const transaction = new sql.Transaction(pool);

  await transaction.begin();

  try {
    // Update existing customer
    const updateResult = await transaction.request()
      .input('email', sql.VarChar(150), 'john@example.com')
      .input('city', sql.VarChar(100), 'Negombo')
      .query(`
        UPDATE dbo.Customers
        SET City = @city
        WHERE Email = @email;
      `);

    // Verify one row was updated
    expect(updateResult.rowsAffected[0]).toBe(1);

    // Retrieve updated record
    const selectResult = await transaction.request()
      .input('email', sql.VarChar(150), 'john@example.com')
      .query(`
        SELECT CustomerName, Email, City
        FROM dbo.Customers
        WHERE Email = @email;
      `);

    // Validate updated data
    expect(selectResult.recordset).toHaveLength(1);
    expect(selectResult.recordset[0].City).toBe('Negombo');

    console.log('UPDATE and database verification successful!');
  } finally {
    // Restore original database data
    await transaction.rollback();
  }
  });

  test.only('DB-008: Delete customer and verify record is removed', async () => {
  const pool = await getDbPool();
  const transaction = new sql.Transaction(pool);

  const testEmail = `delete_test_${Date.now()}@example.com`;

  await transaction.begin();

  try {
    // 1. Insert temporary customer
    await transaction.request()
      .input('name', sql.VarChar(100), 'Delete Test Customer')
      .input('email', sql.VarChar(150), testEmail)
      .input('city', sql.VarChar(100), 'Colombo')
      .query(`
        INSERT INTO dbo.Customers (CustomerName, Email, City)
        VALUES (@name, @email, @city);
      `);

    // 2. Confirm customer exists before deleting
    const beforeDelete = await transaction.request()
      .input('email', sql.VarChar(150), testEmail)
      .query(`
        SELECT CustomerID, Email
        FROM dbo.Customers
        WHERE Email = @email;
      `);

    expect(beforeDelete.recordset).toHaveLength(1);

    // 3. Delete the temporary customer
    const deleteResult = await transaction.request()
      .input('email', sql.VarChar(150), testEmail)
      .query(`
        DELETE FROM dbo.Customers
        WHERE Email = @email;
      `);

    // 4. Verify exactly one row was deleted
    expect(deleteResult.rowsAffected[0]).toBe(1);

    // 5. Verify the record no longer exists
    const afterDelete = await transaction.request()
      .input('email', sql.VarChar(150), testEmail)
      .query(`
        SELECT CustomerID
        FROM dbo.Customers
        WHERE Email = @email;
      `);

    expect(afterDelete.recordset).toHaveLength(0);

    console.log('DELETE and database verification successful!');
  } finally {
    // Roll back the transaction to leave the database unchanged
    await transaction.rollback();
  }
  });
});