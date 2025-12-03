import { instanceBackendNet } from "@/lib/config";
import type { IReponseApi } from "@/lib/interfaces/api.interface";
import type { APIRoute } from "astro";

export const DELETE: APIRoute = async ({ params, request, cookies }) => {
  try {
    console.log("ELIMINAR PRODUCTO!!!!")
    const dataResp = (await instanceBackendNet.delete(
      `product/eliminar-producto-id/${params.idProduct}`,
      {
        params: {
          token: cookies.get("accessToken")?.value,
        },
      }
    )) as IReponseApi;
    console.log(dataResp);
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
