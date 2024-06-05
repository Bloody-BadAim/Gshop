// TokenService.ts
export class TokenService {
    /**
     * Store the current JWT token in local storage
     * 
     * @param token The current JWT token
     */
    public setToken(token: string): void {
        console.log("Setting token in localStorage:", token);
        localStorage.setItem("token", token);
    }

    /**
     * Retrieve the stored JWT token from local storage
     * 
     * @returns JWT token when successful, otherwise `undefined`.
     */
    public getToken(): string | undefined {
        const token: string | undefined = localStorage.getItem("token") || undefined;
        console.log("Retrieved token from localStorage:", token);
        return token;
    }

    /**
     * Remove the JWT token from local storage
     */
    public removeToken(): void {
        console.log("Removing token from localStorage");
        localStorage.removeItem("token");
    }
}
