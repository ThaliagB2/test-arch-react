import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material'

export type BaseTableColumn<T> = {
    label: string
    align?: 'left' | 'right' | 'center'
    render: (row: T) => React.ReactNode
}

type Props<T> = {
    columns: BaseTableColumn<T>[]
    rows: T[]
    keyExtractor: (row: T) => string
    size?: 'small' | 'medium'
}

export const BaseTable = <T,>({ columns, rows, keyExtractor, size = 'medium' }: Props<T>) => {
    return (
        <TableContainer component={Paper}>
            <Table size={size}>
                <TableHead>
                    <TableRow>
                        {columns.map((col, index) => (
                            <TableCell key={index} align={col.align ?? 'left'}>
                                {col.label}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map(row => (
                        <TableRow key={keyExtractor(row)} hover>
                            {columns.map((col, index) => (
                                <TableCell key={index} align={col.align ?? 'left'}>
                                    {col.render(row)}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
