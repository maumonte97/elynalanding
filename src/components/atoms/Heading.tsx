import { typography, colors } from "@/src/design-system/tokens";

interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
}

export function Heading({ level, children, className = "" }: HeadingProps) {
  const Tag = `h${level}` as const;
  const sizeMap = {
    1: typography.fontSize["3xl"],
    2: typography.fontSize["2xl"],
    3: typography.fontSize["xl"],
    4: typography.fontSize["lg"],
    5: typography.fontSize["base"],
    6: typography.fontSize["sm"],
  };
  return (
    <Tag
      style={{
        fontWeight: typography.fontWeight.bold,
        color: colors.neutral.gray[900],
        fontSize: sizeMap[level],
        lineHeight: typography.lineHeight.tight,
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}
