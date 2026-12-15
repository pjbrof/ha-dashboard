export interface HassEntity {
  entity_id: string
  state: string
  attributes: Record<string, unknown>
  last_changed: string
  last_updated: string
}

export interface HassConfig {
  location_name?: string
  time_zone?: string
  unit_system?: { temperature?: string }
}

export interface Hass {
  states: Record<string, HassEntity>
  config: HassConfig
  callService: (domain: string, service: string, serviceData?: Record<string, unknown>) => Promise<void>
  connection?: { subscribeEvents?: (...args: unknown[]) => Promise<() => void> }
}

declare global {
  interface Window {
    hass?: Hass
  }
}
