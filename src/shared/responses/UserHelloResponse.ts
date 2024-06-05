import { AuthorizationLevel } from "@shared/types/UserData";

export type UserHelloResponse = {
    email: string;
    cartItems: string[] | undefined;
    authorizationLevel: AuthorizationLevel | undefined;
};
