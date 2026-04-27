import { useState } from "react";
import {
  Card,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Text,
  Container,
  Stack,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { register, RegisterParams } from "../../lib/pocketbase";
import { useNavigate } from "react-router-dom";

export function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirm: "",
    },
    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value)
          ? null
          : "Проверьте правильность введеного email",
      password: (value) =>
        value.length >= 6 ? null : "Пароль должен быть не менее 6 символов",
      passwordConfirm: (value, values) =>
        value !== values.password ? "Пароли не совпадают" : null,
    },
  });

  const handleSubmit = async (values: RegisterParams) => {
    setLoading(true);
    try {
      await register(values);
      navigate("/login");
    } catch (error) {
      form.setErrors({
        email: "Ошибка при регистрации. Такой email уже зарегистрирован",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size="sm" py="xl">
      <Title order={2} ta="center" mb="lg">
        Создать аккаунт
      </Title>
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput label="Имя" placeholder="Кришна дас" required />
            <TextInput
              label="Email"
              placeholder="your@email.com"
              required
              {...form.getInputProps("email")}
            />
            <PasswordInput
              label="Пароль"
              placeholder="Ваш пароль"
              required
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label="Подтвердите пароль"
              placeholder="Подтвердите пароль"
              required
              {...form.getInputProps("passwordConfirm")}
            />
            <Button type="submit" loading={loading}>
              Зарегистрироваться
            </Button>
          </Stack>
        </form>
        <Text c="dimmed" size="sm" ta="center" mt="md">
          Уже есть аккаунт?{" "}
          <Text component="a" href="/login" c="blue">
            Войти
          </Text>
        </Text>
      </Card>
    </Container>
  );
}
