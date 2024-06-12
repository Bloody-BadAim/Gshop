export function generateRandomColor(): string {
    const letters:any = "0123456789ABCDEF";
    let color:any = "#";
    for (let i:number = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

export function getImageUrl(item: any): string {
if (item.external_product_image_url) {
    return item.external_product_image_url;
} else if (item.imagePath) {
    return `../../public/${item.imagePath}`;
} else {
    return "";
}
}
