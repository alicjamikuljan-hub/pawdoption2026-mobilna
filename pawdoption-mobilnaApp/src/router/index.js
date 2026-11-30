import { currentUser } from '../services/auth';

import { defineRouter } from '#q-app'

import {
  createRouter,
  createMemoryHistory,
  createWebHashHistory,
  createWebHistory
} from 'vue-router'

import routes from './routes'

export default defineRouter(function () {

  const createHistory = import.meta.env.QUASAR_SERVER
    ? createMemoryHistory
    : import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(
      import.meta.env.QUASAR_VUE_ROUTER_BASE
    )
  })

  Router.beforeEach((to) => {
  const protectedPage = to.matched.some(
    record => record.meta.requiresAuth
  );
  if (protectedPage && !currentUser.value) {
    return { path: '/prijava', query: { redirect: to.fullPath } };
  }
  return true;
});


  return Router
})
