
const peso = (options: Intl.NumberFormatOptions) => 
    new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", ...options});


export const formatPesoFull = (n: number) => peso({ maximumFractionDigits: 0}).format(n);
export const formatPesoCompact = (n: number) => peso({ notation: "compact", maximumFractionDigits: 2}).format(n);