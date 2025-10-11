import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

function getCookie(name){
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [key, value] = c.split("=");
    if (key === name) {
      return decodeURIComponent(value);
    }
  }
  return null;
}


export const baseApi = createApi({
    reducerPath: "baseApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/v1",
        credentials: "include",
        prepareHeaders: (headers) => {
            const token = getCookie("adminToken");
            headers.set("authorization", `Bearer ${token}`);
            // headers.set("Content-Type", "application/json");
        },
    }),
    tagTypes: ['Subscriptions','Review'],
    endpoints: () => {
        return {}
    },
})