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
import { cartApi } from '../entities/sales/cart/api/cartApi';
import { couponsApi } from '../entities/marketing/coupons/api/couponsApi';

import { auditApi } from '../entities/admin-audit/api/auditApi';
import { brandApi } from '../entities/catalog/brand/api/brandApi';
import { reviewApi } from '../entities/review/api/reviewApi';
import { ticketApi } from '../entities/ticket/api/ticketApi';
import { uploadApi } from '../shared/api/uploadApi';
import { notificationsApi } from '../entities/admin/notifications/api/notificationsApi';
import { settingsApi } from '../entities/admin/settings/api/settingsApi';
import { contactApi } from '../entities/support/contact/api/contactApi';
import { complaintsApi } from '../entities/support/complaints/api/complaintsApi';
import authReducer from '../features/auth/model/authSlice';
import cartReducer from '../features/cart/model/cartSlice';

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
    [cartApi.reducerPath]: cartApi.reducer,
    [couponsApi.reducerPath]: couponsApi.reducer,
    [auditApi.reducerPath]: auditApi.reducer,
    [brandApi.reducerPath]: brandApi.reducer,
    [reviewApi.reducerPath]: reviewApi.reducer,
    [ticketApi.reducerPath]: ticketApi.reducer,
    [uploadApi.reducerPath]: uploadApi.reducer,
    [notificationsApi.reducerPath]: notificationsApi.reducer,
    [settingsApi.reducerPath]: settingsApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    [complaintsApi.reducerPath]: complaintsApi.reducer,
    auth: authReducer,
    cart: cartReducer,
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
        cartApi.middleware,
        couponsApi.middleware,
        auditApi.middleware,
        brandApi.middleware,
        reviewApi.middleware,
        ticketApi.middleware,
        uploadApi.middleware,
        notificationsApi.middleware,
        settingsApi.middleware,
        contactApi.middleware,
        complaintsApi.middleware
      ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
