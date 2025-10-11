import { baseApi } from "../../api/baseApi"

export const orderApi = baseApi.injectEndpoints({
    endpoints : (builder)=>{
         return {
            getAllOrders : builder.query({
                query: (query)=>{
                    return {
                        url: '/order/get-all-order',
                        method: 'GET',
                        params: query
                    }
                }
            }),
            getOrderById : builder.query({
                query: (id)=>{
                    return {
                        url: `/order/get-order-by-id/${id}`,
                        method: 'GET',
                    }
                }
            }),
            updateOrder  : builder.mutation({
                query: ({id, data})=>{
                    return {
                        url: `/order/update-order/${id}`,
                        method: 'PATCH',
                        body: data
                    }
                }
            })
         }
    }
})
 
 export const {useGetAllOrdersQuery, useGetOrderByIdQuery, useUpdateOrderMutation} = orderApi