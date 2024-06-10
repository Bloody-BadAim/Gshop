import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserData } from "@shared/types";
import { UserLoginFormModel, UserRegisterFormModel } from "@shared/formModels";
import { getConnection, queryDatabase } from "../services/databaseService";
import { CustomJwtPayload } from "../types/jwt";
import { UserHelloResponse } from "@shared/responses/UserHelloResponse";
import { getErrorMessage } from "../utils/errorUtiles";

export class UserController {
    name: string;
    public async register(req: Request, res: Response): Promise<void> {
        const formModel: UserRegisterFormModel = req.body as UserRegisterFormModel;

        let connection: any = null;
        try {
            connection = await getConnection();
            const existingUser: UserData[] = await queryDatabase<UserData[]>(connection, "SELECT * FROM user WHERE email = ?", [formModel.email]);

            if (existingUser.length > 0) {
                res.status(400).json({ message: "This email address is already used." });
                return;
            }

            const hashedPassword: string = bcrypt.hashSync(formModel.password, 4);
            const insertUserQuery: string = "INSERT INTO user (email, password, name) VALUES (?, ?, ?)";
            await connection.execute(insertUserQuery, [formModel.email, hashedPassword, formModel.name]);

            res.status(200).json({ message: "Successfully registered user." });
        } catch (error) {
            console.error("Failed to register user:", getErrorMessage(error));
            res.status(500).json({ message: "Internal server error", error: getErrorMessage(error) });
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    public async login(req: Request, res: Response): Promise<void> {
        const formModel: UserLoginFormModel = req.body as UserLoginFormModel;

        console.log("Received login request with formModel:", formModel); // Log formModel for debugging

        if (!formModel.email || !formModel.password) {
            res.status(400).json({ message: "Email and password are required." });
            return;
        }

        let connection: any = null;
        try {
            connection = await getConnection();
            const userResult: UserData[] = await queryDatabase<UserData[]>(connection, "SELECT * FROM user WHERE email = ?", [formModel.email]);

            console.log("User result from database:", userResult); // Log the userResult for debugging

            if (userResult.length === 0) {
                res.status(400).json({ message: "User not found" });
                return;
            }

            const user: UserData = userResult[0];
            const passwordMatch: boolean = bcrypt.compareSync(formModel.password, user.password);

            console.log("Password match result:", passwordMatch); // Log the password comparison result

            if (!passwordMatch) {
                res.status(400).json({ message: "Incorrect password" });
                return;
            }

            const payload: CustomJwtPayload = { userId: user.id };
            const token: string = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "1h" });

            res.json({ token });
        } catch (error) {
            console.error("Failed to login user:", getErrorMessage(error));
            res.status(500).json({ message: "Internal server error", error: getErrorMessage(error) });
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    public async hello(req: Request, res: Response): Promise<void> {
        console.log("User data in request:", req.user);
        const userData: UserData = req.user!;

        if (!userData) {
            res.status(401).json({ message: "Unauthorized: No user data found in request." });
            return;
        }

        let connection: any = null;
        try {
            connection = await getConnection();
            
            const cartItemsQuery: string = `
                SELECT oi.* 
                FROM orderitem oi 
                JOIN \`order\` o ON oi.orderId = o.id 
                WHERE o.userId = ?
            `;
            const cartItems: any[] = await queryDatabase<any[]>(connection, cartItemsQuery, [userData.id]);
            console.log("Cart items retrieved:", cartItems);

            const cartItemNames: string[] = cartItems.map(item => item.productId);

            const response: UserHelloResponse = {
                email: userData.email,
                cartItems: cartItemNames,
                authorizationLevel: userData.authorizationLevel,
            };

            res.json(response);
        } catch (error) {
            console.error("Failed to fetch user data:", getErrorMessage(error));
            res.status(500).json({ message: "Internal server error", error: getErrorMessage(error) });
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    // eslint-disable-next-line @typescript-eslint/require-await
    public async logout(_: Request, res: Response): Promise<void> {
        res.json({
            message: "You are logged out.",
        });
    }
    
    

    public async updateUserData(req: Request, res: Response): Promise<void> {
        const authHeader: string | undefined = req.headers["authorization"];
        const token: string | undefined = authHeader && authHeader.split(" ")[1];

        if (!token) {
            console.log("No token provided");
            res.status(401).send("Unauthorized");
            return;
        }
        console.log("Retrieved token:", token);

        let connection: any = null;
        try {
            const decodedToken: CustomJwtPayload = jwt.verify(token, process.env.JWT_SECRET_KEY) as CustomJwtPayload;
            const userId: number = decodedToken.userId;
            console.log("Decoded token:", decodedToken);

            const { name, email } = req.body;
            if (!name || !email) {
                res.status(400).send("Bad Request: Missing required fields");
                return;
            }
            console.log("Request body:", { name, email });

            try {
                connection = await getConnection();
                console.log("Database connection established");

                const updateUserDataQuery: any = `
                    UPDATE user SET name = ?, email = ? WHERE id = ?
                `;
                console.log("Executing query:", updateUserDataQuery, [name, email, userId]);
                //  await queryDatabase(connection, updateUserDataQuery, [name, email,userId]);
                 await connection.execute(updateUserDataQuery, [name, email,userId]);
                

                res.status(200).json({ message: "User data updated successfully" });
            } catch (dbError) {
                console.error("Database error:", getErrorMessage(dbError));
                res.status(500).json({ message: "Internal server error", error: getErrorMessage(dbError) });
                console.log("ndsjcbj:"+ name,email,userId);
            } finally {
                if (connection) {
                    await connection.release();
                    console.log("Database connection released");
                }
            }
        } catch (jwtError) {
            console.error("JWT error:", getErrorMessage(jwtError));
            res.status(406).json({ message: "Internal server error", error: getErrorMessage(jwtError) });
        }
    }
        
    public async deleteUser(req: Request, res: Response): Promise<void> {
        const authHeader: string | undefined = req.headers["authorization"];
        const token: string | undefined = authHeader && authHeader.split(" ")[1];

        if (!token) {
            console.log("No token provided");
            res.status(401).send("Unauthorized");
            return;
        }
        console.log("Retrieved token:", token);

        let connection: any = null;
        try {
            const decodedToken: CustomJwtPayload = jwt.verify(token, process.env.JWT_SECRET_KEY) as CustomJwtPayload;
            const userId: number = decodedToken.userId;
            console.log("Decoded token:", decodedToken);

            try {
                connection = await getConnection();
                console.log("Database connection established");

                const deleteUserQuery: string = `
                    DELETE FROM user WHERE id = ?
                `;
                console.log("Executing query:", deleteUserQuery, [userId]);
                await connection.execute(deleteUserQuery, [userId]);

                res.status(200).json({ message: "User deleted successfully" });
            } catch (dbError) {
                console.error("Database error:", getErrorMessage(dbError));
                res.status(500).json({ message: "Internal server error", error: getErrorMessage(dbError) });
            } finally {
                if (connection) {
                    await connection.release();
                    console.log("Database connection released");
                }
            }
        } catch (jwtError) {
            console.error("JWT error:", getErrorMessage(jwtError));
            res.status(406).json({ message: "Internal server error", error: getErrorMessage(jwtError) });
        }
    }
 
     
    


    public async getUserData( 
        req: Request,
        res: Response,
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
            
            const getUserDataQuery: string = `
            SELECT name, email,authorizationLevel
            FROM user WHERE id = ?
            `;
            const UserData: any[] = await queryDatabase<any[]>(connection, getUserDataQuery, [userId]);
            console.log("data is sorted", UserData);

            

           

            res.json(UserData);
        }  finally {
            if (connection) {
                await connection.release();
            }
        }
    }catch (error) {
            console.error("Failed to fetch user data:", getErrorMessage(error));
            res.status(500).json({ message: "Internal server error", error: getErrorMessage(error) });
        }
}
}
    

// // Add utility function for error messages
// function getErrorMessage(error: unknown): string {
//     if (error instanceof Error) {
//         return error.message;
//     }
//     return String(error);
// }
