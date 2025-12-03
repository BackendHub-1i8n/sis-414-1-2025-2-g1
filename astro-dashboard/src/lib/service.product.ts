import { instanceBackendAstro } from "./config";

export interface IProductCreate {
  name: string;
  price: number;
  categorieId: string;
}

export async function createProduct(product: IProductCreate): Promise<any> {
  const response = await instanceBackendAstro.post(
    "/api/products/create-product",
    product
  );
  return response as unknown;
}

export async function listProducts(): Promise<any> {
  const response = await instanceBackendAstro.get(
    "/api/products/list-products"
  );
  return response as unknown;
}

export async function getProductbyId(idproduct: string): Promise<any> {
  const response = await instanceBackendAstro.get(`/api/products/${idproduct}`);
  return response as unknown;
}

export async function editProductCompleteById(
  idproduct: string,
  { name, price }: { name: string; price: number }
): Promise<any> {
  const response = await instanceBackendAstro.put(
    `/api/products/edit-producto-complete/${idproduct}`,
    { name, price }
  );
  return response as unknown;
}

export async function deleteProductbyId(idproduct: string): Promise<any> {
  const response = await instanceBackendAstro.delete(`/api/products/delete-product/${idproduct}`);
  return response as unknown;
}