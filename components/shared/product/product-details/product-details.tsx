import Image, { StaticImageData } from "next/image";

import { Product } from "@/types/ProductType";
import styles from "./product-details.module.css";

import {getProductOptions} from "@/utils/product-helpers";

import ColorSelector from "@/components/shared/product/product-color-selector/product-color-selector";
import ButtonFav from "@/components/ui/button-fav/button-fav";

import { isProductInWishlist } from "@/services/wishlistService";
import ButtonAddToCart from "@/components/ui/button-add-to-cart/button-add-to-cart";



export default async function ProductDetails({ product}: { product: Product }) {
    const { colors } = getProductOptions(product);

    const imageProduct: Array<string | StaticImageData> = product?.image_product?.map(img => img.image_url) || [];

    const imageUrl = imageProduct.length > 0 ? imageProduct[0] : null;

    const price = product?.product_variant?.[0]?.price;

    const isInWishlist = await isProductInWishlist(product.id);

    return (
        <section className={styles.productDetailsContainer}>
            <div className={styles.productNameDescription}>{product.name}</div>
            <div>
                {imageUrl && (
                    <Image
                        src={imageUrl}
                        alt={product.name ?? ""}
                        width={600}
                        height={600}
                        priority
                    />
                )}
            </div>
            <div className={styles.productOptionsAndInfo}>
                <ButtonFav key={product.id} productId={product.id} initialIsInWishlist={isInWishlist} />
                <span>{price}€</span>
                <div className={styles.contenedorColores}>
                    <ColorSelector product={product} colors={colors} selectedColor={product.color_id} />
                </div>
                <p>
                    Orders shipped within 1-2 days. FREE delivery for orders over € 200.{" "}
                    <span>Compare delivery methods </span>
                </p>
                <span>Delivered to 90100, Finland.</span>
                
                <ButtonAddToCart initialProduct={product} />
                <div className={styles.buttonsExtraInfo}>
                    <button>SHIPPING AND RETURNS</button>
                    <button>VIEW LOOKS</button>
                    <button>CONTACT US</button>
                </div>
            </div>
        </section>
    );
}
