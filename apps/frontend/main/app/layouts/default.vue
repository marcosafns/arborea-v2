<template>
  <div class="min-h-screen flex flex-col bg-background text-foreground">
    <!-- 🌿 Header global -->
    <AppHeader />

    <!-- 🌱 Conteúdo das páginas -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- 🌿 Footer global -->
    <AppFooter />
  </div>
</template>

<script setup>
// Nenhuma lógica aqui — o layout só organiza os componentes
</script>
