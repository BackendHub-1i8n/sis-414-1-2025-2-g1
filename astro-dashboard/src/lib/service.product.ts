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
