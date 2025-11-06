<script setup lang="ts">
import type { PricingTableColumn } from '@nuxt/ui'

const columns = ref<PricingTableColumn[]>([
  {
    title: 'Arbórea Básico',
    description: 'Para quem quer começar pequeno, com o essencial para monitorar sua primeira estação.',
    price: { monthly: 0, yearly: 0 },
    button: { label: 'Começar grátis', color: 'primary', to: '/cadastro' },
    features: [
      { label: '1 estação conectada', included: true },
      { label: 'Painel de monitoramento básico', included: true },
      { label: 'Exportação CSV', included: true },
      { label: 'Alertas e notificações', included: false },
      { label: 'Relatórios avançados', included: false },
      { label: 'Suporte prioritário', included: false },
    ],
  },
  {
    title: 'Arbórea Plus',
    description: 'Nosso plano mais popular, com recursos inteligentes para crescer junto com seu projeto.',
    price: { monthly: 89, yearly: 890 },
    badge: 'Mais popular',
    featured: true,
    button: { label: 'Assinar agora', color: 'primary', to: '/cadastro' },
    features: [
      { label: 'Até 5 estações conectadas', included: true },
      { label: 'Painel e relatórios avançados', included: true },
      { label: 'Exportação e histórico ilimitado', included: true },
      { label: 'Alertas e notificações inteligentes', included: true },
      { label: 'Suporte prioritário', included: true },
      { label: 'API de integração', included: false },
    ],
  },
  {
    title: 'Arbórea Infinite',
    description: 'Para organizações e projetos em larga escala, com integrações e suporte completo.',
    price: { monthly: 249, yearly: 2490 },
    button: { label: 'Falar com o time', color: 'neutral', variant: 'outline', to: '/contato' },
    features: [
      { label: 'Estações ilimitadas', included: true },
      { label: 'API e integrações completas', included: true },
      { label: 'Relatórios customizados', included: true },
      { label: 'Consultoria ambiental personalizada', included: true },
      { label: 'Suporte dedicado 24h', included: true },
    ],
  },
])
</script>

<template>
  <!-- 🌿 Hero -->
  <UPageHero
    title="Planos Arbórea"
    description="Escolha o plano ideal para o seu projeto e monitore o meio ambiente com eficiência e propósito."
    headline="/planos"
    size="xl"
    :ui="{
      wrapper: 'text-center py-28',
      title: 'text-6xl md:text-7xl font-bold mb-6',
      description: 'text-lg md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed',
    }"
  />

  <USeparator icon="mingcute:leaf-line" size="lg" class="my-16" />

  <!-- 💚 Tabela de planos -->
  <UContainer class="max-w-6xl mx-auto py-20">
    <div class="text-center mb-16">
      <h2 class="text-4xl md:text-5xl font-semibold mb-4">
        Compare os <span class="text-primary">planos Arbórea</span>
      </h2>
      <p class="text-gray-500 text-lg max-w-3xl mx-auto">
        Todos os planos incluem acesso ao painel de monitoramento e dados em tempo real das estações.
      </p>
    </div>

    <UPricingTable
      v-motion="'fade-visible'"
      :columns="columns"
      color="primary"
      period="mês"
      size="lg"
      currency="R$"
      :ui="{
        wrapper: 'overflow-x-auto',
        header: 'bg-background/60 backdrop-blur-md rounded-t-xl',
        column: 'rounded-2xl border border-gray-200/20 shadow-sm hover:shadow-lg transition-all bg-background/70 backdrop-blur-sm',
        price: 'text-4xl md:text-5xl font-semibold text-primary',
        badge: 'text-sm bg-primary/10 text-primary font-medium rounded-full px-3 py-1',
        button: 'mt-6',
      }"
    />
  </UContainer>

  <USeparator icon="i-heroicons-sparkles" size="lg" class="my-20" />

  <!-- CTA final -->
  <UContainer class="text-center py-20 max-w-4xl mx-auto">
    <h2 class="text-3xl md:text-4xl font-semibold mb-6">
      🌎 Pronto para evoluir com a Arbórea?
    </h2>
    <p class="text-gray-500 text-lg mb-8">
      Comece hoje com o plano ideal e acompanhe o futuro sustentável através dos seus dados.
    </p>
    <UButton size="lg" color="primary" icon="i-heroicons-arrow-right" to="/cadastro">
      Criar conta gratuita
    </UButton>
  </UContainer>
</template>
