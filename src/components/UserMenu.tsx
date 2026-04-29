import { ActionIcon, Avatar, Group } from '@mantine/core';
import { SignOutIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '@/api/users';

export function UserMenu() {
  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <Group gap={8}>
      <Avatar alt={user.name || user.email} name={user.name} autoContrast />
      <ActionIcon onClick={handleLogout} variant="default">
        <SignOutIcon />
      </ActionIcon>
    </Group>
  );
}
