import { OrderItem } from "./OrderItem";
import { MerchItem } from "./merchItem";

export type Order = {
    id: number;
    games: OrderItem[];
    merch: MerchItem[]
    status: string;
};
