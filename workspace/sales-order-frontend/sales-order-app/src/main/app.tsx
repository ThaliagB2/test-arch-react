import React from 'react'
import { BrowserRouter } from 'react-router-dom'

import { AppRoutes } from './routes'
import { AppShell } from '@/presentation/layouts/app-shell/app-shell'
import { ThemeAppProvider } from '@/infra/theme/theme-provider'

export const App: React.FC = () => {
    return (
        <BrowserRouter>
            <ThemeAppProvider>
                <AppShell>
                    <AppRoutes />
                </AppShell>
            </ThemeAppProvider>
        </BrowserRouter>
    )
}
