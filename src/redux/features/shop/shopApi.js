import { baseApi } from "../../api/baseApi";

export const shopApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: ({ limit, page }) => '/shop/get-all-products?limit=' + limit + '&page=' + page,
        }),
        addProduct: builder.mutation({
            query: (data) => {

                return {
                    url: '/shop/add-product',
                    method: 'POST',
                    body: data,
                }
            },
        }),
        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/shop/delete-product/${id}`,
                method: 'PATCH',
            }),
        }),
        getProductById: builder.query({
            query: (id) => `shop/get-single-product/${id}`,
        }),
        updateProduct: builder.mutation({
            query: ({ id, data }) => {
                console.log(id, data);
                return {
                    url: `/shop/update-product/${id}`,
                    method: 'PATCH',
                    body: data,
                }
            },
        })
    }),
    overrideExisting: false,
})
export const { useGetProductsQuery, useDeleteProductMutation, useAddProductMutation, useGetProductByIdQuery, useUpdateProductMutation } = shopApi