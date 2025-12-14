import dayjs from 'dayjs'
import 'dayjs/locale/fr'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

export const formatRelativeTime = (date: Date | string, locale: string = 'en') => {
  return dayjs(date).locale(locale).fromNow()
}