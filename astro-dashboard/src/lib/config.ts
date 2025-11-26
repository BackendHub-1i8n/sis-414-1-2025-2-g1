import axios from "axios";

// Configuracion de Axios para el BACKEND NET
export const instanceBackendNet = axios.create({
  baseURL: import.meta.env.BACKEND_URL ?? "http://localhost:5118",
  timeout: 60000,
  headers: { "X-Custom-Header": "mi-backend" },
});

//INTERCEPTOR PARA LO QUE ENVIAMOS AL BACKEND NET
instanceBackendNet.interceptors.request.use(
  function (config) {
    const { token } = config.params || {};
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

//INTERCEPTOR PARA LO QUE RECIBIMOS DEL BACKEND NET
instanceBackendNet.interceptors.response.use(
  function (response) {
    return response.data;
  },
  function (error) {
    return Promise.reject(error.response.data);
  }
);

// Configuracion de Axios para el BACKEND DE ASTRO
export const instanceBackendAstro = axios.create({
  baseURL: import.meta.env.DOMAIN_ASTRO ?? "http://localhost:4321/",
  timeout: 60000,
  headers: { "X-Custom-Header": "backend-astro" },
});

//INTERCEPTOR PARA LO QUE ENVIAMOS AL BACKEND ASTRO
instanceBackendAstro.interceptors.request.use(
  function (config) {
    console.log(config);
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

//INTERCEPTOR PARA LO QUE RECIBIMOS DEL BACKEND ASTRO
instanceBackendAstro.interceptors.response.use(
  function (response) {
    return response.data;
  },
  function (error) {
    return Promise.reject(error.response.data);
  }
);
