import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
    Box,
    AppBar,
    Toolbar,
    Typography,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    IconButton,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'

import i18n from '@/infra/i18n'
import { ROUTES } from '@/shared/constants/routes'

const DRAWER_WIDTH = 220

type Props = {
    children: React.ReactNode
}

export const AppShell: React.FC<Props> = ({ children }) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))
    const [mobileOpen, setMobileOpen] = useState(false)
    const navigate = useNavigate()
    const location = useLocation()

    const menuItems = [
        { label: i18n.translate('menu.salesOrders'), path: ROUTES.SALES_ORDERS },
        { label: i18n.translate('menu.settings'), path: ROUTES.SETTINGS },
    ]

    const drawer = (
        <List>
            {menuItems.map(item => (
                <ListItemButton
                    key={item.path}
                    selected={location.pathname === item.path}
                    onClick={() => { navigate(item.path); setMobileOpen(false) }}
                >
                    <ListItemText primary={item.label} />
                </ListItemButton>
            ))}
        </List>
    )

    return (
        <Box sx={{ display: 'flex' }}>
            <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
                <Toolbar>
                    {isMobile && (
                        <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 2 }}>
                            <MenuIcon />
                        </IconButton>
                    )}
                    <Typography variant="h6" noWrap>Sales Order</Typography>
                </Toolbar>
            </AppBar>

            <Drawer
                variant={isMobile ? 'temporary' : 'permanent'}
                open={isMobile ? mobileOpen : true}
                onClose={() => setMobileOpen(false)}
                sx={{
                    width: DRAWER_WIDTH,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
                }}
            >
                <Toolbar />
                {drawer}
            </Drawer>

            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <Toolbar />
                {children}
            </Box>
        </Box>
    )
}
