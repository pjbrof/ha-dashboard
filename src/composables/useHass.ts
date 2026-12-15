import { computed, onMounted, onUnmounted, reactive, ref, shallowRef, type Ref } from 'vue'
import type { Hass, HassEntity } from '../types/home-assistant'

const demoStates = reactive<Record<string, HassEntity>>({
  'light.living_room': {
    entity_id: 'light.living_room', state: 'on', attributes: { friendly_name: 'Living room', brightness: 210 },
    last_changed: new Date().toISOString(), last_updated: new Date().toISOString(),
  },
  'climate.downstairs': {
    entity_id: 'climate.downstairs', state: 'heat', attributes: { friendly_name: 'Downstairs', current_temperature: 21.4, temperature: 22 },
    last_changed: new Date().toISOString(), last_updated: new Date().toISOString(),
  },
  'sensor.outdoor_temperature': {
    entity_id: 'sensor.outdoor_temperature', state: '18.2', attributes: { friendly_name: 'Outside temperature', unit_of_measurement: '°C' },
    last_changed: new Date().toISOString(), last_updated: new Date().toISOString(),
  },
})

export function useHass(): {
  hass: Ref<Hass | undefined>
  isConnected: Ref<boolean>
  entities: Ref<HassEntity[]>
  callService: (domain: string, service: string, serviceData?: Record<string, unknown>) => Promise<void>
} {
  const hass = shallowRef<Hass>()
  const isConnected = ref(false)
  let cleanup: (() => void) | undefined

  const updateFromWindow = () => {
    if (window.hass) {
      hass.value = window.hass
      isConnected.value = true
    }
  }

  onMounted(() => {
    updateFromWindow()
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === 'hass' && event.data.hass) {
        hass.value = event.data.hass as Hass
        isConnected.value = true
      }
    }
    window.addEventListener('message', onMessage)
    cleanup = () => window.removeEventListener('message', onMessage)
  })

  onUnmounted(() => cleanup?.())

  const entities = computed(() => Object.values(hass.value?.states ?? demoStates))

  const callService = async (domain: string, service: string, serviceData?: Record<string, unknown>) => {
    if (hass.value) {
      await hass.value.callService(domain, service, serviceData)
      return
    }
    // Keep the dashboard interactive while running outside Home Assistant.
    const entityId = serviceData?.entity_id
    if (typeof entityId === 'string' && demoStates[entityId]) {
      demoStates[entityId].state = demoStates[entityId].state === 'on' ? 'off' : 'on'
    }
  }

  return { hass, isConnected, entities, callService }
}
