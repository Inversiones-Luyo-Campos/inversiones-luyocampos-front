import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/api/authApi';
import { categoryApi } from '../entities/catalog/category/api/categoryApi';
import { productApi } from '../entities/catalog/product/api/productApi';
import { catalogApi } from '../entities/catalog/catalogs/api/catalogApi';
import { profileApi } from '../entities/profile/api/profileApi';
import { orderApi } from '../entities/sales/order/api/orderApi';
import { customerApi } from '../entities/sales/customer/api/customerApi';
import { dashboardApi } from '../entities/analytics/dashboard/api/dashboardApi';
import { reportsApi } from '../entities/analytics/reports/api/reportsApi';
import { inventoryApi } from '../entities/catalog/inventory/api/inventoryApi';
import { promotionsApi } from '../entities/marketing/promotions/api/promotionsApi';
import authReducer from '../features/auth/model/authSlice';

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [catalogApi.reducerPath]: catalogApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [customerApi.reducerPath]: customerApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [reportsApi.reducerPath]: reportsApi.reducer,
    [inventoryApi.reducerPath]: inventoryApi.reducer,
    [promotionsApi.reducerPath]: promotionsApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(categoryApi.middleware)
      .concat(productApi.middleware)
      .concat(catalogApi.middleware)
      .concat(profileApi.middleware)
      .concat(orderApi.middleware)
      .concat(
        customerApi.middleware,
        dashboardApi.middleware,
        reportsApi.middleware,
        inventoryApi.middleware,
        promotionsApi.middleware,
      ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
