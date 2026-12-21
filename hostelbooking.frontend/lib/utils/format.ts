const currency = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
});

export const formatCurrency = (amount: number) => currency.format(amount);

export const formatDate = (iso: string) =>
    new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(iso));

export function formatFileSize(bytes: number) {
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}