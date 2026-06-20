import {
  Card,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Text,
  Container,
  Stack,
} from '@mantine/core';
import { isEmail, useForm } from '@mantine/form';
import { ClientResponseError } from 'pocketbase';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '@/api/users';

export function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
    },
    validate: {
      email: isEmail('Проверьте правильность введеного email'),
      password: (value) => (value.length >= 6 ? null : 'Пароль должен быть не менее 6 символов'),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
      navigate('/');
    } catch (e) {
      const error = e as ClientResponseError;
      form.setErrors({ password: error.message || 'Неправильный email или пароль' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size="sm" py="xl">
      <Title order={2} ta="center" mb="lg">
        Приветствуем!
      </Title>
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Email"
              placeholder="your@email.com"
              required
              {...form.getInputProps('email')}
            />
            <PasswordInput
              label="Пароль"
              placeholder="Ваш пароль"
              required
              {...form.getInputProps('password')}
            />
            <Button type="submit" fullWidth loading={loading}>
              Войти
            </Button>
          </Stack>
        </form>
        <Text c="dimmed" size="sm" ta="center" mt="md">
          Нет аккаунта?{' '}
          <Text component="a" href="/register" c="blue">
            Зарегистрироваться
          </Text>
        </Text>
      </Card>
    </Container>
  );
}
