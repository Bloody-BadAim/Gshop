import { UserLoginFormModel } from "@shared/formModels/UserLoginFormModel";
import { UserRegisterFormModel } from "@shared/formModels/UserRegisterFormModel";
import { UserHelloResponse } from "@shared/responses/UserHelloResponse";
import { TokenService } from "./TokenService";

const headers: { "Content-Type": string } = {
    "Content-Type": "application/json",
};

export class UserService {
    private _tokenService: TokenService = new TokenService();

    public async login(formData: UserLoginFormModel): Promise<boolean> {
        console.log("Sending login request with formData:", formData); // Log formData for debugging

        const response: Response = await fetch(`${viteConfiguration.API_URL}users/login`, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(formData),
        });

        if (!response.ok) {
            console.error("Login request failed:", response);
            return false;
        }

        const json: { token: string } = await response.json();
        console.log("Login response: ", json);

        if (json.token) {
            this._tokenService.setToken(json.token);
            return true;
        }

        return false;
    }

    public async getWelcome(): Promise<UserHelloResponse | undefined> {
        const token: string | undefined = this._tokenService.getToken();

        if (!token) {
            console.error("Token is not available");
            return undefined;
        }

        console.log("Retrieved token:", token);

        const response: Response = await fetch(`${viteConfiguration.API_URL}users/hello`, {
            method: "GET",
            headers: { ...headers, Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
            console.error(response);
            return undefined;
        }

        return (await response.json()) as UserHelloResponse;
    }

    public async logout(): Promise<boolean> {
        const token: string | undefined = this._tokenService.getToken();

        if (!token) {
            return false;
        }
        const response: Response = await fetch(`${viteConfiguration.API_URL}users/logout`, {
            method: "GET",
            headers: { ...headers, Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
            console.error(response);
            return false;
        }

        this._tokenService.removeToken();
        return true;
    }

    public async addOrderItemToCart(id: number): Promise<number | undefined> {
        const token: string | undefined = this._tokenService.getToken();

        if (!token) {
            console.error("Token is not available");
            return undefined;
        }

        const response: Response = await fetch(`${viteConfiguration.API_URL}users/cart/${id}`, {
            method: "POST",
            headers: { ...headers, Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
            console.error(response);
            return undefined;
        }

        return (await response.json()) as number;
    }

    public async register(formData: UserRegisterFormModel): Promise<boolean> {
        const response: Response = await fetch(`${viteConfiguration.API_URL}users/register`, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(formData),
        });

        if (!response.ok) {
            console.error(response);
            return false;
        }

        return true;
    }

    public async getUserData(): Promise<UserHelloResponse | undefined> {
        const token: string | undefined = this._tokenService.getToken();

        if (!token) {
            console.error("Token is not available");
            return undefined;
        }

        console.log("Retrieved token:", token);

        const response: Response = await fetch(`${viteConfiguration.API_URL}user`, {
            method: "GET",
            headers: { ...headers, Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
            console.error(response);
            return undefined;
        }

        return (await response.json()) as UserHelloResponse;
    }

    public async updateUserData(userData: { name: string; email: string }): Promise<boolean> {
        const token: string | undefined = this._tokenService.getToken();

        if (!token) {
            console.error("Token is not available");
            return false;
        }

        const response: Response = await fetch(`${viteConfiguration.API_URL}user/update`, {
            method: "PUT",
            headers: { ...headers, Authorization: `Bearer ${token}` },
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            console.error("Update request failed:", response);
            return false;
        }

        return true;
    }

    public async deleteUser(): Promise<boolean> {
        const token: string | undefined = this._tokenService.getToken();

        if (!token) {
            console.error("Token is not available");
            return false;
        }

        const response: Response = await fetch(`${viteConfiguration.API_URL}user/delete`, {
            method: "DELETE",
            headers: { ...headers, Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
            console.error("Delete request failed:", response);
            return false;
        }

        return true;
    }
}
