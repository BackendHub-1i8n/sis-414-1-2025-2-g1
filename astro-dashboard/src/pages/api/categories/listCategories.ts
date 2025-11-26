import { instanceBackendNet } from "@/lib/config";
import type { IReponseApi } from "@/lib/interfaces/api.interface";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ cookies, redirect }) => {
  try {
    console.log("LLEGANDO AL BACKEND DE ASTRO - LISTCATEGORIES");
    const dataResp = (await instanceBackendNet.get(
      "/categorie/listar-categorias",
      {
        params: {
          token: cookies.get("accessToken")?.value,
        },
      }
    )) as IReponseApi;

    return new Response(JSON.stringify(dataResp.result), {
      status: dataResp.code,
    });
  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: "error" }), {
      status: 500,
    });
  }
};
