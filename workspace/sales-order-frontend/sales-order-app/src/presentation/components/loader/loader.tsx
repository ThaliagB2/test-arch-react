import React from 'react'
import { Box, CircularProgress } from '@mui/material'

type Props = {
    size?: number
}

export const Loader: React.FC<Props> = ({ size = 40 }) => {
    return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
            <CircularProgress size={size} />
        </Box>
    )
}
