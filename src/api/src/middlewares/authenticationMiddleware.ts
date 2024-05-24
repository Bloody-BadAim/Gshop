import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { CustomJwtPayload } from "../types/jwt";
import { getConnection, queryDatabase } from "../services/databaseService";

export async function handleTokenBasedAuthentication(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    const authHeader: string | undefined = req.headers["authorization"];
    const token: string | undefined = authHeader && authHeader.split(" ")[1];

    if (!token) {
        console.log("No token provided");
        res.status(401).send("Unauthorized");
        return;
    }
    console.log("Retrieved token:", token);

    try {
        const decodedToken: CustomJwtPayload = jwt.verify(token, process.env.JWT_SECRET_KEY) as CustomJwtPayload;
        const userId: number = decodedToken.userId;

        let connection: any = null;
        try {
            connection = await getConnection();
            const userResult: any[] = await queryDatabase<any[]>(connection, "SELECT * FROM user WHERE id = ?", [userId]);

            if (userResult.length === 0) {
                console.log("User not found");
                res.status(401).send("Unauthorized");
                return;
            }

            req.user = userResult[0];
            console.log("User data attached to request:", req.user);
            next();
        } catch (error) {
            console.error("Database error during token authentication:", error);
            res.status(500).json({ message: "Internal server error" });
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    } catch (error) {
        console.error("Token verification error:", error);
        res.status(401).send("Unauthorized");
    }
}
