import { createRouter, createWebHistory } from 'vue-router'

import CartView from '@/views/rr-cart-view.vue'
import CookiesPolicyView from '@/views/static/rr-cookies-policy-view.vue'
import CustomerServiceView from '@/views/static/rr-customer-service-view.vue'
import HomeView from '@/views/rr-landing-view.vue'
import PrivacyPolicyView from '@/views/static/rr-privacy-policy-view.vue'
import ProductView from '@/views/rr-product-details-view.vue'
import ProductsView from '@/views/rr-products-view.vue'
import TermsOfServiceView from '@/views/static/rr-terms-of-service-view.vue'

const routes = [
  /** Dynamic views */
  { path: '/', component: HomeView },
  {
    path: '/products',
    component: ProductsView,
  },
  {
    path: '/products/:id',
    component: ProductView,
  },
  {
    path: '/cart',
    component: CartView,
  },
  /** static views */
  { path: '/cookies-policy', component: CookiesPolicyView },
  { path: '/customer-service', component: CustomerServiceView },
  { path: '/privacy-policy', component: PrivacyPolicyView },
  { path: '/terms-of-service', component: TermsOfServiceView },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
