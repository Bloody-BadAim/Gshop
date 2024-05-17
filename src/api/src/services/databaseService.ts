import { PoolConnection, Pool, createPool, Connection } from "mysql2/promise";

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
    const queryResult: any = await connection.query(query, values);
    return queryResult[0] as T;
}

/**
 * Retrieves a connection from the connection pool. If the connection pool does not exist, it creates one.
 * @returns {Promise<PoolConnection>} - A promise that resolves to a database connection.
 */
export function getConnection(): Promise<PoolConnection> {
    if (!connectionPool) {
        connectionPool = createPool({
            host: process.env.DB_HOST,
            port: parseInt(process.env.DB_PORT as string),
            database: process.env.DB_DATABASE,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT as string),
        });
    }

    return connectionPool.getConnection();
}
