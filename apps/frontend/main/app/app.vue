<script setup lang="ts">
import type { FooterColumn, NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const items = computed<NavigationMenuItem[]>(() => [{
  label: 'Sobre nós',
  to: 'about',
  active: route.path.startsWith('/about')
}, {
  label: 'Planos',
  to: '/plans',
  active: route.path.startsWith('/plans')
}, {
  label: "Dashboards",
  to: '/dashboards',
  active: route.path.startsWith('/dashboards')
}, {
  label: "Relatórios",
  to: '/reports',
  active: route.path.startsWith('/reports')
}])

</script>

<template>
  <UApp>
    <UHeader title="arbórea" mode="drawer" toggle-side="left">
      <template #title>
        <img src="/img/logo.svg" class="h-10 w-auto">
      </template>

      <UNavigationMenu :items="items" :highlight="true" variant="link"/>

      <template #right>
        <UColorModeButton />

        <UButton
          color="neutral"
          variant="ghost"
          to="/"
          target="_blank"
          icon="material-symbols:login-rounded"
        />
      </template>

      <template #body>
        <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      </template>
    </UHeader>
    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>
    <UFooter>
      <template #left>
        <p class="text-muted text-sm">arbórea inovações © {{ new Date().getFullYear() }}</p>
      </template>

      <template #right>
        <UButton
          icon="i-simple-icons-instagram"
          color="neutral"
          variant="ghost"
          to="https://www.instagram.com/arborea.inovacoes/"
          target="_blank"
        />
        <UButton
          icon="i-simple-icons-github"
          color="neutral"
          variant="ghost"
          to="https://github.com/marcosafns/arborea-v2"
          target="_blank"
        />
        <UButton
          icon="i-simple-icons-linkedin"
          color="neutral"
          variant="ghost"
          to="https://br.linkedin.com/company/arborea-inovacoes"
          target="_blank"
        />
      </template>
    </UFooter>
  </UApp>
</template>
