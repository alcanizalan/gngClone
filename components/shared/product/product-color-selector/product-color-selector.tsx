"use client"
import { Color } from "@/types/ProductType";
import styles from "./product-color-selector.module.css";

import { Product } from "@/types/ProductType";

import { useRouter } from "next/navigation";

export default function ColorSelector({ product, colors, selectedColor, onColorChange }: { product: Product; colors: Color[]; selectedColor: number; onColorChange?: (colorId: number) => void }){
    const router = useRouter();
    
    const handleColorChange = (colorId: number) => {
            if (onColorChange) {
            onColorChange(colorId);
            return;
        }

        const targetProduct = product.group_product?.product?.find((p) => p.color?.id === colorId);
    
            if (targetProduct && targetProduct.slug !== product.slug) {
                router.push(`/product/${targetProduct.slug}`);
            }
        };

    return(
        <div className={styles.contenedorColores}>
            {
                colors.map((color) => {
                    return(
                        <button
                            className={styles.contenedorColor}
                            key={color.id}
                            style={{backgroundColor: color.hex, border: color.id === selectedColor ? "1px solid black" : "none"}}
                            type="button"
                            aria-label={color.name}
                            aria-pressed={color.id === selectedColor}
                            onClick={() => handleColorChange(color.id)}
                        ></button>
                    )
                })
            }
        </div>
    )
}