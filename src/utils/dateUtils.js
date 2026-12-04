// Converte "2027-03-12" em "12/03/2027"
export function formatDate(iso) {
  if (!iso) return '';
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

// Converte "12/03/2027" em "2027-03-12". Retorna null se a data for inválida.
export function brDateToIso(text) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text.trim());
  if (!match) return null;
  const [, day, month, year] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  const valid =
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day);
  return valid ? `${year}-${month}-${day}` : null;
}

// Retorna true se o texto estiver no formato HH:mm (00:00 a 23:59)
export function isValidTime(text) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(text.trim());
}

export function formatPrice(event) {
  if (event.isFree) return 'Gratuito';
  return `R$ ${Number(event.price).toFixed(2).replace('.', ',')}`;
}
