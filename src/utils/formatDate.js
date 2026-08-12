import { format } from "date-fns";
import { tr } from 'date-fns/locale';
export function formatDate(date) {
    return format(date, 'dd MMMM yyyy', { locale: tr });
}
