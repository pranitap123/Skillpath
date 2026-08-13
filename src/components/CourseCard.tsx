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

export interface CourseCardProps {
  title: string;
  instructor?: string;
  description?: string;
  priceAmount: number;
  currency: 'INR' | 'USD';
  imageUrl?: string;
  accentColor?: string;
  borderRadius?: number;
  refundable?: boolean;
}

export default function CourseCard({
  title = "Course Title",
  instructor = "Skillpath Creator",
  description = "Learn real-world skills with step-by-step execution.",
  priceAmount = 199900,
  currency = 'INR',
  imageUrl,
  accentColor = '#0055FF',
  borderRadius = 12,
  refundable = false,
}: CourseCardProps) {
  const formattedPrice = formatCurrency(priceAmount, currency);

  return (
    <div
      style={{
        borderRadius: `${borderRadius}px`,
        border: `1px solid #E5E7EB`,
        padding: "20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        backgroundColor: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
        position: "relative",
      }}
    >
      <div>
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title} 
            style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: `${borderRadius - 4}px`, marginBottom: "16px" }} 
          />
        ) : (
          <div style={{ width: "100%", height: "140px", backgroundColor: "#F3F4F6", borderRadius: `${borderRadius - 4}px`, marginBottom: "16px", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
            Course Preview
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px", marginBottom: "8px" }}>
          <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600, color: "#111827" }}>{title}</h3>
          {refundable && (
            <span style={{ fontSize: "0.75rem", padding: "2px 8px", backgroundColor: "#ECFDF5", color: "#059669", borderRadius: "9999px", fontWeight: 500, whiteSpace: "nowrap" }}>
              Refundable
            </span>
          )}
        </div>

        <p style={{ margin: "0 0 8px 0", fontSize: "0.875rem", color: "#6B7280" }}>{instructor}</p>

        {/* Description truncated to cleanly cut off at two lines */}
        <p style={{ 
          margin: "0 0 16px 0", 
          fontSize: "0.875rem", 
          color: "#4B5563", 
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          lineHeight: "1.4"
        }}>
          {description}
        </p>
      </div>

      <div style={{ paddingTop: "12px", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "1.125rem", fontWeight: 700, color: accentColor }}>{formattedPrice}</span>
      </div>
    </div>
  );
}

addPropertyControls(CourseCard, {
  title: { type: ControlType.String, title: "Title", defaultValue: "Advanced React Patterns" },
  description: { type: ControlType.String, title: "Description", defaultValue: "Master component architecture." },
  priceAmount: { type: ControlType.Number, title: "Price", defaultValue: 199900 },
  currency: { type: ControlType.Enum, options: ["INR", "USD"], title: "Currency", defaultValue: "INR" },
  accentColor: { type: ControlType.Color, title: "Accent Color", defaultValue: "#0055FF" },
  borderRadius: { type: ControlType.Number, title: "Border Radius", min: 0, max: 32, defaultValue: 12 },
});