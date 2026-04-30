export type ThemeColors = {
    primaryMain: string
    primaryLight: string
    primaryDark: string
    secondaryMain: string
    secondaryLight: string
    secondaryDark: string
    error: string
    warning: string
    success: string
    info: string
    background: string
    surface: string
    border: string
    textPrimary: string
    textSecondary: string
}

export type ThemeTypography = {
    fontFamily: string
    fontUrl: string
    baseFontSize: number
}

export type ThemeLayout = {
    borderRadius: number
    headerHeight: number
    sidebarWidth: number
}

export type ThemeLogos = {
    header: string
    secondary: string
    login: string
    favicon: string
}

export type ThemeMode = 'light' | 'dark' | 'system'

export type ThemeConfig = {
    colors: ThemeColors
    typography: ThemeTypography
    layout: ThemeLayout
    logos: ThemeLogos
    mode: ThemeMode
    customCss: string
}
