export type FunnelInput = {
  visits: number; leadRate: number; closeRate: number; spend: number; ticket: number;
};

export function calculateFunnel(input: FunnelInput) {
  if (Object.values(input).some(value => value < 0)) throw new Error("Values cannot be negative");
  const leads = Math.round(input.visits * input.leadRate);
  const sales = Math.round(leads * input.closeRate);
  const revenue = sales * input.ticket;
  return { leads, sales, cac: sales ? input.spend / sales : 0, revenue, roas: input.spend ? revenue / input.spend : 0 };
}