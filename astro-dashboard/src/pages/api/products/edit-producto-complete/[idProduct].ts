import { instanceBackendNet } from "@/lib/config";
import type { IReponseApi } from "@/lib/interfaces/api.interface";
import type { APIRoute } from "astro";

export const PUT: APIRoute = async ({ params, request, cookies }) => {
  try {
    const { name, price } = await request.json();

    console.log("backend astro EDITAR producto por id");
    console.log("el producto con id", params.idProduct);
    const dataResp = (await instanceBackendNet.put(
      `product/actualizar-producto-por-id/${params.idProduct}`,{ name, price },
      {
        params: {
          token: cookies.get("accessToken")?.value,
        },
      }
    )) as IReponseApi;
    return new Response(JSON.stringify(dataResp.result), {
      status: dataResp.code,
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
