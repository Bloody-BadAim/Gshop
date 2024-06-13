import { PoolConnection, Pool, createPool, Connection } from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();  // Load environment variables from .env file

let connectionPool: Pool;

/**
 * Executes a query on the given database connection.
 * @param connection {Connection} - The database connection.
 * @param query {string} - The SQL query to execute.
 * @param values {any[]} - The values to be used in the SQL query.
 * @returns {Promise<T>} - The result of the query.
 */
export async function queryDatabase<T = any>(
    connection: Connection,
    query: string,
    ...values: any[]
): Promise<T> {
    try {
        const queryResult: any = await connection.query(query, values);
        return queryResult[0] as T;
    } catch (error) {
        console.error("Error executing query:", error);
        throw error;
    }
}

/**
 * Retrieves a connection from the connection pool. If the connection pool does not exist, it creates one.
 * @returns {Promise<PoolConnection>} - A promise that resolves to a database connection.
 */
export async function getConnection(): Promise<PoolConnection> {
    if (!connectionPool) {
        console.log("Creating new connection pool...");
        connectionPool = createPool({
            host: process.env.DB_HOST,
            port: parseInt(process.env.DB_PORT as string),
            database: process.env.DB_DATABASE,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT as string),
        });
    }

    try {
        console.log("Getting connection from pool...");
        return await connectionPool.getConnection();
    } catch (error) {
        console.error("Error getting connection from pool:", error);
        throw error;
    }
}

// Testing connection
void (async (): Promise<void> => {
    try {
        const connection: PoolConnection = await getConnection();
        console.log("Connection successful:", connection);
        connection.release(); // Release the connection back to the pool
    } catch (error) {
        console.error("Connection test failed:", error);
    }
})();
