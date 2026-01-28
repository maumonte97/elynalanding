import { colors, typography, spacing, borderRadius } from "@/src/design-system/tokens";

interface HighlightCardProps {
  title: string;
  items: string[];
}

export function HighlightCard({ title, items }: HighlightCardProps) {
  return (
    <div
      style={{
        background: colors.primary.orangeLight,
        padding: spacing.xl,
        borderRadius: borderRadius.lg,
        border: `1px solid ${colors.primary.orange}`,
      }}
    >
      <h2
        style={{
          fontWeight: typography.fontWeight.semibold,
          fontSize: typography.fontSize.lg,
          marginBottom: spacing.sm,
          color: colors.neutral.gray[900],
        }}
      >
        {title}
      </h2>
      <ul style={{ textAlign: "left" }}>
        {items.map((item, idx) => (
          <li
            key={idx}
            style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral.gray[700],
              marginBottom: spacing.xs,
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
