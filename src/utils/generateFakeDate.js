import { subDays } from 'date-fns';
export function generateFakeDate(id) {
    return subDays(new Date(), id);
}