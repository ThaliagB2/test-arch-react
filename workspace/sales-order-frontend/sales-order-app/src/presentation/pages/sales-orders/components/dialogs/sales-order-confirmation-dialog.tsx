import React from 'react'
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material'
import i18n from '@/infra/i18n'

type Props = {
    open: boolean
    onConfirm: () => void
    onCancel: () => void
}

export const SalesOrderConfirmationDialog: React.FC<Props> = ({ open, onConfirm, onCancel }) => {
    return (
        <Dialog open={open} onClose={onCancel}>
            <DialogTitle>{i18n.translate('salesOrders.dialog.title')}</DialogTitle>
            <DialogContent>
                <DialogContentText>{i18n.translate('salesOrders.dialog.message')}</DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={onCancel}>{i18n.translate('common.cancel')}</Button>
                <Button onClick={onConfirm} variant="contained">{i18n.translate('common.confirm')}</Button>
            </DialogActions>
        </Dialog>
    )
}
