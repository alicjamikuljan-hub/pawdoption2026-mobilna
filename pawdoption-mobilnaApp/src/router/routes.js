const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('../pages/HomePage.vue') },
      { path: 'prijava', component: () => import('../pages/LoginPage.vue') },
      { path: 'registracija', component: () => import('../pages/RegisterPage.vue') },
      { path: 'zivotinje-za-udomljavanje', component: () => import('../pages/AnimalsForAdoptionPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'zivotinja/:id', component: () => import('../pages/AnimalDetailsPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'zahtjev-za-udomljavanje', component: () => import('../pages/AdoptionRequestPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'o-nama', component: () => import('../pages/AboutUsPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'profil', component: () => import('../pages/ProfilePage.vue'),
        meta: { requiresAuth: true } }
    ]
  },
  { path: '/:catchAll(.*)*', component: () => import('../pages/ErrorNotFound.vue') }
];
export default routes;
