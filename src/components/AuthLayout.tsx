import { Navigate, Outlet } from "react-router-dom";
import { getCurrentUser } from "../lib/pocketbase";
import { AppShell, Group, Text } from "@mantine/core";
import { UserMenu } from "./UserMenu";
import { ColorSchemeToggle } from "./ColorSchemeToggle/ColorSchemeToggle";

export function AuthLayout() {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <AppShell padding="md">
      <AppShell.Header>
        <Group h="100%" p="sm" align="center" justify="space-between">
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
