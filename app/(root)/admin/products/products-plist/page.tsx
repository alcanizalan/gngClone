
import styles from "./page.module.css";
import { Suspense } from "react";
import ProductsPlist from "@/components/shared/product/product-plist/product-plist";

import { requireAdmin } from "@/lib/supabase/admin";

export default async function ProductsPlistPage() {
  await requireAdmin();
    return (
        <section className={styles.section}>
        <h1>Variantes de producto</h1>
        <Suspense fallback={<div>Loading products...</div>}>
            <ProductsPlist />
        </Suspense>
        </section>
    );
}