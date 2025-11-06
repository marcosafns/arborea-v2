<script setup lang="ts">
const desc =
  'Monitore o clima, controle o crescimento e conecte-se com sua plantação de forma inteligente.'

const features = [
  {
    title: 'Tecnologia Sustentável',
    description:
      'A arbórea une sensores e automação para otimizar o uso de recursos naturais e promover agricultura inteligente.',
    icon: 'material-symbols:eco-outline-rounded',
  },
  {
    title: 'Monitoramento em Tempo Real',
    description:
      'Acompanhe temperatura, umidade e outras métricas essenciais direto do seu painel, em qualquer lugar.',
    icon: 'material-symbols:sensors-rounded',
  },
  {
    title: 'Conexão Inteligente',
    description:
      'Integre seus dispositivos e receba alertas automáticos para manter sua plantação sempre saudável.',
    icon: 'material-symbols:hub-outline-rounded',
  },
]
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- HERO -->
    <UPageHero
      title="arbórea: Natureza + Tecnologia"
      :description="desc"
      :ui="{
        wrapper: 'py-40 md:py-60 text-center relative z-10',
      }"
    />

    <!-- SEPARATOR -->
    <USeparator
      icon="material-symbols:nest-eco-leaf-outline-rounded"
      class="my-10"
    />

    <!-- SECTION -->
    <UContainer class="py-20">

      <!-- FEATURES GRID -->
      <UPageGrid cols="3" md-cols="1" gap="8">
        <UPageCard
          v-for="(f, i) in features"
          :key="i"
          :title="f.title"
          :description="f.description"
          :icon="f.icon"
          orientation="horizontal"
          spotlight
          spotlight-color="primary"
          class="hover:scale-[1.02] transition-transform duration-300"
        />
      </UPageGrid>
    </UContainer>
  </div>
</template>

<style scoped>

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

.UPageCard:hover {
  animation: float 2s ease-in-out infinite;
}
</style>
