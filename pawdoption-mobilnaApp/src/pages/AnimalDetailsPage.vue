<template>
  <q-page class="q-pa-md">

    <h1>Detalji životinje</h1>

    <p>ID životinje: {{ route.params.id }}</p>

  </q-page>
</template>

<script setup>

import { useRoute } from 'vue-router'

const route = useRoute()

</script>
