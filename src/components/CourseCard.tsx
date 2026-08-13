import * as React from "react";

export function formatCurrency(
  amount: number,
  currencyCode: 'INR' | 'USD'
): string {
  const decimalAmount = amount / 100;
  const locale = currencyCode === 'INR' ? 'en-IN' : 'en-US';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(decimalAmount);
}

// TypeScript interface
export interface CourseCardProps {
  title: string;
  instructor: string;
  priceAmount: number;
  currency: 'INR' | 'USD';
  imageUrl: string;
}

// React component
export default function CourseCard({
  title,
  instructor,
  priceAmount,
  currency,
  imageUrl,
}: CourseCardProps) {
  const formattedPrice = formatCurrency(priceAmount, currency);

  return (
    <div>
      <img src={imageUrl} alt={title} style={{ width: "100%", height: "auto" }} />
      <h3>{title}</h3>
      <p>{instructor}</p>
      <span>{formattedPrice}</span>
    </div>
  );
}