import React from 'react'
import { Alert, Button, Box } from '@mui/material'

type Props = {
    error: string
    reload?: () => void
}

export const ErrorMessage: React.FC<Props> = ({ error, reload }) => {
    return (
        <Box display="flex" flexDirection="column" gap={2} p={2}>
            <Alert severity="error">{error}</Alert>
            {reload && (
                <Button variant="outlined" color="error" onClick={reload} sx={{ alignSelf: 'flex-start' }}>
                    Tentar novamente
                </Button>
            )}
        </Box>
    )
}
