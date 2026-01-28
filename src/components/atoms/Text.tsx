import { typography, colors } from "@/src/design-system/tokens";

interface TextProps {
  children: React.ReactNode;
  className?: string;
}

export function Text({ children, className = "" }: TextProps) {
  return (
    <p
      style={{
        color: colors.neutral.gray[600],
        fontSize: typography.fontSize.base,
        lineHeight: typography.lineHeight.normal,
      }}
      className={className}
    >
      {children}
    </p>
  );
}
