import { instanceBackendNet } from "@/lib/config";
import type { IReponseApi } from "@/lib/interfaces/api.interface";
import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const { name, price, categorieId } = await request.json();
    const dataResp = (await instanceBackendNet.post(
      "/product/crear-producto",
      {
        name,
        price,
        categorieId,
      },
      {
        params: {
          token: cookies.get("accessToken")?.value,
        },
      }
    )) as IReponseApi;
    console.log("Respuesta del backend .NET:");
    console.log(dataResp);
    console.log("Respuesta del backend .NET:");

    return new Response(JSON.stringify({ success: "eeee" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    const errorApi = error as IReponseApi;
    console.log(errorApi);
    return new Response(JSON.stringify({ message: errorApi.message }), {
      status: errorApi.code,
    });
  }
};
