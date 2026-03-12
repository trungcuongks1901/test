import Card, { type CardProps } from '@mui/material/Card';

export type AppCardProps = CardProps;

export function AppCard(props: AppCardProps) {
  return (
    <Card
      sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}
      {...props}
    />
  );
}
