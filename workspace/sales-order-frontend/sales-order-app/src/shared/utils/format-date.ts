import dayjs from 'dayjs'

export const formatDate = (value: string | Date, template = 'DD/MM/YYYY HH:mm'): string => {
    if (!value) return '-'
    return dayjs(value).format(template)
}
