export const formatAmount = (amount: number) => {
  const isNegative = amount < 0;
  const absoluteAmount = Math.abs(amount);
  const formattedAmount = absoluteAmount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return {
    formatted: `₹${formattedAmount}`,
    isNegative,
  };
};

export const getNameFirstLetter = (name: string, max: number = 2) => {
  return name
    .split(" ")
    ?.map((word: any) => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, max);
};

export const buildQueryString = (params: Record<string, any>): string => {
  const query = Object.entries(params)
    .filter(([_, value]) => value !== null && value !== undefined && String(value).trim() !== "")
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");

  return query ? query : "";
};

export const randomColor = () => {
  const colors = [
    "#FFA07A",
    "#20B2AA",
    "#9370DB",
    "#3CB371",
    "#FF8C00",
    "#6495ED",
    "#FF69B4",
    "#1E90FF",
    "#00CED1",
    "#BA55D3",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};
