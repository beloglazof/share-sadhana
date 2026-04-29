import { AppShell, Group, Text } from '@mantine/core';
import { Navigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '@/api/users';
import { ColorSchemeToggle } from './ColorSchemeToggle/ColorSchemeToggle';
import { UserMenu } from './UserMenu';

export function AuthLayout() {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <AppShell
      header={{
        height: 60,
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="sm" align="center" justify="space-between">
          <Text fw={900} size="lg" variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>
            Share Sadhana
          </Text>
          <Group>
            <ColorSchemeToggle />
            <UserMenu />
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
