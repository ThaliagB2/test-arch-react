import { createTheme, Theme } from '@mui/material/styles'

import { ThemeConfig } from './theme-config'

export const buildMuiTheme = (config: ThemeConfig, isDark: boolean): Theme => {
    return createTheme({
        palette: {
            mode: isDark ? 'dark' : 'light',
            primary: {
                main: config.colors.primaryMain,
                light: config.colors.primaryLight,
                dark: config.colors.primaryDark,
            },
            secondary: {
                main: config.colors.secondaryMain,
                light: config.colors.secondaryLight,
                dark: config.colors.secondaryDark,
            },
            error: { main: config.colors.error },
            warning: { main: config.colors.warning },
            success: { main: config.colors.success },
            info: { main: config.colors.info },
            background: {
                default: config.colors.background,
                paper: config.colors.surface,
            },
            text: {
                primary: config.colors.textPrimary,
                secondary: config.colors.textSecondary,
            },
        },
        typography: {
            fontFamily: config.typography.fontFamily,
            fontSize: config.typography.baseFontSize,
        },
        shape: {
            borderRadius: config.layout.borderRadius,
        },
    })
}

export const resolveIsDark = (mode: ThemeConfig['mode']): boolean => {
    if (mode === 'dark') return true
    if (mode === 'light') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
}
