"use client";

import styles from './button-fav.module.css';
import Image from 'next/image';
import { alternateItemInWishlist } from '@/services/wishlistService';
import { useState } from 'react';

export default function ButtonFav({ productId, initialIsInWishlist }: { productId: string; initialIsInWishlist: boolean }) {

    const [isInWishlist, setIsInWishlist] = useState(
        initialIsInWishlist
    );

    const [pending, setPending] = useState(false);

    const [errorMessage, setErrorMessage] = useState("");

    async function handleClick() {
        if (pending) return;

        setPending(true);
        setErrorMessage("");

        try {
            const { isInWishlist } = await alternateItemInWishlist(productId);
            if (isInWishlist === null) {
                setErrorMessage("No se pudieron actualizar los favoritos.");
            } else {
                setIsInWishlist(isInWishlist);
            }
        } catch {
            setErrorMessage("No se pudieron actualizar los favoritos.");
        } finally {
            setPending(false);
        }
    }


    return(
        <>
        <button
            type="button"
            className={styles.button}
            onClick={handleClick}
            disabled={pending}
            aria-label={
                isInWishlist
                    ? "Eliminar de favoritos"
                    : "Añadir a favoritos"
            }
        >
            <Image
                src={
                    isInWishlist
                        ? "/icons/favorite_fill_black.svg"
                        : "/icons/favorite_black.svg"
                }
                alt=""
                width={24}
                height={24}
            />
        </button>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        </>
    )
        
}   