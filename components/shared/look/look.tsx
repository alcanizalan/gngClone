
import Image from "next/image";

import styles from "./look.module.css";

import { LookModule } from "@/types/ProductType";
import Link from "next/link";


export default function Look({ name, imageLook, products }: LookModule) {
    return(
        <div className={styles.lookContainer}>
            <div className={styles.completeLook}>
                <Image src={imageLook} alt={name} className={styles.imageLook}/>
            </div>
            <div className={styles.articlesLook}>
                {
                    products.map((product, index) => {
                        return(
                            <Link key={index} href={`/product/${product.slug}`} className={styles.link}>
                                <div className={styles.imageProductContainer}>
                                     <Image src={product.image} alt={product.name} fill className={styles.productImage}/>
                                </div>
                            </Link>
                        )
                    })
                }
            </div>
        </div>
    )
}