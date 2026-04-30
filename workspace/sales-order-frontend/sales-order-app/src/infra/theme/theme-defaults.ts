import { ThemeConfig } from './theme-config'

export const DEFAULT_THEME: ThemeConfig = {
    colors: {
        primaryMain: '#2563eb',
        primaryLight: '#3b82f6',
        primaryDark: '#1d4ed8',
        secondaryMain: '#64748b',
        secondaryLight: '#94a3b8',
        secondaryDark: '#475569',
        error: '#ef4444',
        warning: '#f59e0b',
        success: '#22c55e',
        info: '#3b82f6',
        background: '#f8fafc',
        surface: '#ffffff',
        border: '#e2e8f0',
        textPrimary: '#0f172a',
        textSecondary: '#64748b',
    },
    typography: {
        fontFamily: 'DM Sans, sans-serif',
        fontUrl: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap',
        baseFontSize: 14,
    },
    layout: {
        borderRadius: 8,
        headerHeight: 52,
        sidebarWidth: 220,
    },
    logos: {
        header: '',
        secondary: '',
        login: '',
        favicon: '',
    },
    mode: 'system',
    customCss: '',
}
