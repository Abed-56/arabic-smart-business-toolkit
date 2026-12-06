const digits = '٠١٢٣٤٥٦٧٨٩';
const persian = '۰۱۲۳۴۵۶۷۸۹';
export function normalizeDigits(value) {
  return String(value).replace(/[٠-٩۰-۹]/g, c => String(digits.includes(c) ? digits.indexOf(c) : persian.indexOf(c)));
}
function integer(value, name, min = 0) {
  if (!Number.isSafeInteger(value) || value < min) throw new RangeError(`${name} must be a safe integer >= ${min}`);
  return value;
}
export function formatIQD(amount, locale = 'ar-IQ') {
  integer(amount, 'amount');
  return new Intl.NumberFormat(locale, {style:'currency', currency:'IQD', maximumFractionDigits:0}).format(amount);
}
export function inventoryChange(stock, delta) {
  integer(stock, 'stock');
  if (!Number.isSafeInteger(delta)) throw new RangeError('delta must be a safe integer');
  return integer(stock + delta, 'resulting stock');
}
export function isLowStock(stock, threshold = 5) {
  return integer(stock,'stock') <= integer(threshold,'threshold');
}
// Only paid eligible items earn stamps. Keep reward redemption separate from purchases.
export function loyaltyStatus(stamps, threshold = 8) {
  integer(stamps,'stamps'); integer(threshold,'threshold',1);
  return {availableRewards: Math.floor(stamps / threshold), progress: stamps % threshold, threshold};
}
export function addPaidStamps(stamps, paidEligibleItems) {
  return integer(integer(stamps,'stamps') + integer(paidEligibleItems,'paidEligibleItems'),'resulting stamps');
}
export function redeemReward(stamps, threshold = 8) {
  if (!loyaltyStatus(stamps, threshold).availableRewards) throw new RangeError('No reward available');
  return stamps - threshold;
}
// Integer IQD; round up to the next billing interval, then round fractional currency up.
export function sessionCharge(minutes, hourlyRate, {minimumMinutes = 30, intervalMinutes = 15} = {}) {
  integer(minutes,'minutes'); integer(hourlyRate,'hourlyRate');
  integer(minimumMinutes,'minimumMinutes'); integer(intervalMinutes,'intervalMinutes',1);
  const billedMinutes = integer(Math.max(minimumMinutes, Math.ceil(minutes / intervalMinutes) * intervalMinutes),'billed minutes');
  const amount = (BigInt(billedMinutes) * BigInt(hourlyRate) + 59n) / 60n;
  return {billedMinutes, amount: integer(Number(amount),'amount')};
}
