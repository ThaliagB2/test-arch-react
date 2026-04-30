import { create } from 'zustand'

import { ThemeConfig } from '@/infra/theme/theme-config'
import { DEFAULT_THEME } from '@/infra/theme/theme-defaults'

type ThemeStore = {
    config: ThemeConfig
    setConfig: (config: ThemeConfig) => void
    updateColors: (colors: Partial<ThemeConfig['colors']>) => void
    setMode: (mode: ThemeConfig['mode']) => void
    reset: () => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
    config: DEFAULT_THEME,

    setConfig: (config) => set({ config }),

    updateColors: (colors) =>
        set(state => ({
            config: { ...state.config, colors: { ...state.config.colors, ...colors } },
        })),

    setMode: (mode) =>
        set(state => ({ config: { ...state.config, mode } })),

    reset: () => set({ config: DEFAULT_THEME }),
}))
