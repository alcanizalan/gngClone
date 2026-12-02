import { getAllProductVariants } from "@/services/productVariantService";

export default async function ProductPlist() {
  const { data, error } = await getAllProductVariants();

  if (error) {
    console.error("Error loading product variants:", error);
    return <p role="alert">No se pudieron cargar las variantes.</p>;
  }

  if (!data?.length) return <p>No hay variantes de producto.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Producto</th>
          <th scope="col">Precio</th>
          <th scope="col">Talla</th>
          <th scope="col">Color</th>
          <th scope="col">Stock</th>
        </tr>
      </thead>
      <tbody>
        {data.map((variant) => {
          // Sin tipos del esquema, Supabase infiere estas relaciones como listas.
          const product = Array.isArray(variant.product) ? variant.product[0] : variant.product;
          const size = Array.isArray(variant.size) ? variant.size[0] : variant.size;
          const color = Array.isArray(product?.color) ? product.color[0] : product?.color;

          return (
            <tr key={variant.id}>
              <td>{product?.name ?? "—"}</td>
              <td>{variant.price}</td>
              <td>{size?.name ?? "—"}</td>
              <td>{color?.name ?? "—"}</td>
              <td>{variant.stock}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
