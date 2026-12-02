import ProductCard from "@/components/shared/product/product-card/product-card";
import styles from "./product-list.module.css";
import { getAllProducts } from "@/services/productService";


export default async function ProductList(){
    
    const { product, error } = await getAllProducts();

    if (error) return <p role="alert">No se pudo cargar el catálogo.</p>;
    if (!product?.length) return <p>No hay productos disponibles.</p>;

    return(
        <div className={styles.shopContainer}>
            {
                product.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            {
                /*<div className={styles.looksContainer}>
                {
                    looks.map((look, index) => {
                        return(
                            <Look key={index} {...look} />
                        )
                    })
                }
                </div>*/
            } 
        </div>
    )
}