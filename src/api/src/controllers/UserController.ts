import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getConnection } from "../services/databaseService";
import { UserData, AuthorizationLevel } from "@shared/types";
import { UserLoginFormModel, UserRegisterFormModel } from "@shared/formModels";
import { CustomJwtPayload } from "../types/jwt";
import { UserHelloResponse } from "@shared/responses/UserHelloResponse";

export class UserController {
    public async register(req: Request, res: Response): Promise<void> {
        const formModel: UserRegisterFormModel = req.body as UserRegisterFormModel;

        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();

            // Validate if the user already exists
            const [existingUser]: any[] = await connection.execute(
                "SELECT * FROM user WHERE email = ?",
                [formModel.email]
            );

            if (existingUser.length > 0) {
                res.status(400).json({ message: "This email address is already used." });
                return;
            }

            // Hash the password
            const hashedPassword: string = bcrypt.hashSync(formModel.password, 10);

            // Create a new user
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const [result]: any = await connection.execute(
                "INSERT INTO user (email, password, name, authorizationLevel) VALUES (?, ?, ?, ?)",
                [formModel.email, hashedPassword, formModel.name, AuthorizationLevel.USER]
            );

            await connection.commit();
            res.status(200).json({ message: "Successfully registered user." });
        } catch (error) {
            if (connection) {
                await connection.rollback();
            }
            res.status(500).json({ message: "Failed to register user." });
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    public async login(req: Request, res: Response): Promise<void> {
        const formModel: UserLoginFormModel = req.body as UserLoginFormModel;

        let connection: any = null;
        try {
            connection = await getConnection();
            const [users]: any[] = await connection.execute(
                "SELECT * FROM user WHERE email = ?",
                [formModel.email]
            );

            if (users.length === 0) {
                res.status(400).json({ message: "User not found" });
                return;
            }

            const user: UserData = users[0];

            const passwordMatch: boolean = bcrypt.compareSync(formModel.password, user.password);

            if (!passwordMatch) {
                res.status(400).json({ message: "Incorrect password" });
                return;
            }

            const payload: CustomJwtPayload = { userId: user.id };
            const token: string = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "1h" });

                res.json({ token });
            } catch (error) {
                res.status(500).json({ message: "Failed to login." });
            } finally {
                if (connection) {
                    await connection.release();
                }
            }
        }
    
        // eslint-disable-next-line @typescript-eslint/require-await
        public async hello(req: Request, res: Response): Promise<void> {
            const userData: UserData = req.user!;
    
            // Assuming you have a method to fetch cart item names
            const cartItemNames: string[] | undefined = userData.cart?.map(
                (e) => `Item ${e.id}` // Placeholder, replace with actual name retrieval logic
            );
    
            const response: UserHelloResponse = {
                email: userData.email,
                cartItems: cartItemNames,
            };
    
            res.json(response);
        }
    
        // eslint-disable-next-line @typescript-eslint/require-await
        public async addOrderItemToCart(req: Request, res: Response): Promise<void> {
            const userData: UserData = req.user!;
            const id: number = parseInt(req.params.id);
    
            // Assuming your CartItem has fields id and amount
            userData.cart ??= [];
            userData.cart.push({
                id: id,
                amount: 1,
            });
    
            res.json(userData.cart?.length || 0);
        }
    
        private generateFakeId(): number {
            return Math.floor(Math.random() * 10000);
        }
    }
    