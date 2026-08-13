import * as React from "react";
import { addPropertyControls, ControlType } from "framer";

export function formatCurrency(amount: number, currencyCode: 'INR' | 'USD'): string {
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
  imageUrl?: string;
  accentColor?: string;
  borderRadius?: number;
}

export default function CourseCard({
  title = "Course Title",
  instructor = "Instructor Name",
  priceAmount = 499900,
  currency = 'INR',
  imageUrl,
  accentColor = '#0055FF',
  borderRadius = 12,
}: CourseCardProps) {
  const formattedPrice = formatCurrency(priceAmount, currency);

  return (
    <div
      style={{
        borderRadius: `${borderRadius}px`,
        border: `2px solid ${accentColor}`,
        padding: "16px",
        fontFamily: "sans-serif",
        maxWidth: "320px",
        overflow: "hidden"
      }}
    >
      {imageUrl ? (
        <img src={imageUrl} alt={title} style={{ width: "100%", height: "auto", borderRadius: `${borderRadius - 4}px` }} />
      ) : (
        <div style={{ width: "100%", height: "180px", backgroundColor: "#f0f0f0", borderRadius: `${borderRadius - 4}px` }} />
      )}
      <h3 style={{ margin: "12px 0 4px 0" }}>{title}</h3>
      <p style={{ margin: "0 0 12px 0", color: "#666" }}>{instructor}</p>
      <span style={{ fontWeight: "bold", color: accentColor }}>{formattedPrice}</span>
    </div>
  );
}

addPropertyControls(CourseCard, {
  title: { 
    type: ControlType.String, 
    title: "Title", 
    defaultValue: "Advanced React Patterns" 
  },
  instructor: { 
    type: ControlType.String, 
    title: "Instructor", 
    defaultValue: "Jane Doe" 
  },
  priceAmount: { 
    type: ControlType.Number, 
    title: "Price (Paise/Cents)", 
    defaultValue: 499900 
  },
  currency: { 
    type: ControlType.Enum, 
    options: ["INR", "USD"], 
    title: "Currency", 
    defaultValue: "INR" 
  },
  imageUrl: { 
    type: ControlType.Image, 
    title: "Cover Image" 
  },
  accentColor: {
    type: ControlType.Color,
    title: 'Accent Color',
    defaultValue: '#0055FF',
  },
  borderRadius: {
    type: ControlType.Number,
    title: 'Border Radius',
    min: 0,
    max: 32,
    defaultValue: 12,
  },
});