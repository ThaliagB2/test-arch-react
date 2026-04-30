import React, { useMemo } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'

import { useThemeStore } from '@/infra/stores/theme-store'
import { buildMuiTheme, resolveIsDark } from './theme-utils'

type Props = { children: React.ReactNode }

export const ThemeAppProvider: React.FC<Props> = ({ children }) => {
    const config = useThemeStore(s => s.config)

    const theme = useMemo(
        () => buildMuiTheme(config, resolveIsDark(config.mode)),
        [config],
    )

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    )
}
