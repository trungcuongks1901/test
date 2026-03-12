import Typography, { type TypographyProps } from '@mui/material/Typography';

export type AppTypographyProps = TypographyProps;

export function AppTypography(props: AppTypographyProps) {
  return <Typography color="text.primary" {...props} />;
}
