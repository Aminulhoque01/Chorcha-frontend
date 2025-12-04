import { baseApi } from "../api/baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProduct: builder.query<any, void>({   // <-- <ResponseType, ArgType>
      query: () => "/api/products",
      providesTags: ["Products"],
    }),
  }),
  overrideExisting: true,
});

export const { useGetProductQuery } = productApi;


 