import { instanceBackendAstro } from "./config";
import type { Categorie } from "./interfaces/categorie.interface";

export async function listCategories(): Promise<Categorie[]> {
  const response = await instanceBackendAstro.get(
    "/api/categories/listCategories"
  );
  return response as unknown as Categorie[];
}
