import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { AppButton, AppCard, AppTextField, AppTypography } from '@/components/common';
import { themeVariables } from '@/theme/theme-variables';

export default function HomePage() {
  return (
    <Box
      component="main"
      sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2 }}
    >
      <AppCard sx={{ maxWidth: 560, width: '100%' }}>
        <Stack spacing={2.5}>
          <AppTypography variant="h4" fontWeight={700}>
            Next.js SSR + MUI
          </AppTypography>

          <AppTypography variant="body2" color="text.secondary">
            Theme hiện tại dùng biến primary: {themeVariables.colors.primary}.
            Chỉ cần sửa trong <code>theme/theme-variables.ts</code> là toàn bộ component sẽ cập nhật.
          </AppTypography>

          <AppTextField label="Họ và tên" placeholder="Nhập họ tên..." />

          <Stack direction="row" spacing={1.5}>
            <AppButton>Tiếp tục</AppButton>
            <AppButton variant="outlined">Hủy</AppButton>
          </Stack>
        </Stack>
      </AppCard>
    </Box>
  );
}
