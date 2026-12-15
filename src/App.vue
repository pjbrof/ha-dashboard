<script setup lang="ts">
import { computed } from 'vue'
import { useHass } from './composables/useHass'

const { hass, isConnected, entities, callService } = useHass()
const lights = computed(() => entities.value.filter((entity) => entity.entity_id.startsWith('light.')))
// const temperature = computed(() => entities.value.find((entity) => entity.entity_id === 'sensor.outdoor_temperature'))
const locationName = computed(() => hass.value?.config.location_name ?? 'My home')

const toggleLight = (entityId: string) => callService('light', 'toggle', { entity_id: entityId })
</script>

<template>
  <main class="shell">
    <header class="topbar">
      <div>
        <p class="eyebrow">HOME ASSISTANT</p>
        <h1>{{ locationName }}</h1>
      </div>
      <div class="status" :class="{ connected: isConnected }">
        <span class="status-dot" />
        {{ isConnected ? 'Connected' : 'Demo mode' }}
      </div>
    </header>
    <section class="grid">
      <article v-for="light in lights" :key="light.entity_id" class="card control-card">
        <div class="icon-badge">✦</div>
        <div class="control-copy"><h3>{{ light.attributes.friendly_name ?? light.entity_id }}</h3><p class="muted">{{ light.state === 'on' ? 'On' : 'Off' }}</p></div>
        <button class="switch" :class="{ on: light.state === 'on' }" :aria-label="`Toggle ${light.entity_id}`" @click="toggleLight(light.entity_id)"><span /></button>
      </article>
    </section>
  </main>
</template>
