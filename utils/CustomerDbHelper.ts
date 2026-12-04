import sql from 'mssql';
import { getDbPool } from './db';

export class CustomerDbHelper {
  private cleanupEmails: string[] = [];

  // Register test data for automatic cleanup
  trackEmail(email: string): void {
    this.cleanupEmails.push(email);
  }

  async insertCustomer(
    customerName: string,
    email: string,
    city: string
  ): Promise<void> {
    
    const pool = await getDbPool();

    await pool.request()
      .input('name', sql.VarChar(100), customerName)
      .input('email', sql.VarChar(150), email)
      .input('city', sql.VarChar(100), city)
      .query(`
        INSERT INTO dbo.Customers (CustomerName, Email, City)
        VALUES (@name, @email, @city)
      `);
  }

  async getCustomerByEmail(email: string) { 
    const pool = await getDbPool();

    const result = await pool.request()
      .input('email', sql.VarChar(150), email)
      .query(`
        SELECT CustomerID, CustomerName, Email, City
        FROM dbo.Customers
        WHERE Email = @email
      `);

    return result.recordset;
  }

  async deleteCustomerByEmail(email: string): Promise<void> {
    const pool = await getDbPool();

    await pool.request()
      .input('email', sql.VarChar(150), email)
      .query(`
        DELETE FROM dbo.Customers
        WHERE Email = @email
      `);
  }

  // Automatically remove all tracked records
  async cleanup(): Promise<void> {
    for (const email of this.cleanupEmails) {
      await this.deleteCustomerByEmail(email);
    }

    this.cleanupEmails = [];
  }
}