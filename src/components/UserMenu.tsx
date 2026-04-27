import { ActionIcon, Button, Group, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { SignOutIcon } from "@phosphor-icons/react";

import { getCurrentUser, logout } from "../lib/pocketbase";

export function UserMenu() {
  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <Group gap={8}>
      <Text>{user.name || user.email}</Text>
      <ActionIcon onClick={handleLogout} variant="default">
        <SignOutIcon />
      </ActionIcon>
    </Group>
  );
}
