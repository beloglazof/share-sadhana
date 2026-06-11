import { useState, useEffect } from "react";
import {
  createSadhanaResult,
  listSadhanaResults,
  SadhanaResult,
} from "../api/sadhanaResults";
import { getCurrentUser } from "@/api/users";
import {
  Container,
  TextInput,
  NumberInput,
  Button,
  Text,
  Alert,
  Group,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import dayjs from "dayjs";
import { Calendar } from "@mantine/dates";

interface FormValues {
  date: Date | null;
  up: string;
  rn: number | "";
  en: string;
  pb: number | "";
  pl: number | "";
  dw: string;
}

const SendSadhanaPage = () => {
  const user = getCurrentUser();
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);
  const [sadhanaResults, setSadhanaResults] = useState<SadhanaResult[]>([]);

  const loadSadhanaResults = async () => {
    try {
      const results = await listSadhanaResults(user!.id);
      setSadhanaResults(results);
    } catch (err) {
      setError("Ошибка загрузки данных садханы");
    }
  };

  useEffect(() => {
    if (user) {
      loadSadhanaResults();
    }
  }, []);

  const getDayStyle = (date: string) => {
    const result = sadhanaResults.find((r) => r.date === date);

    if (result) {
      return { backgroundColor: "#86efac", color: "#065f46" }; // Зеленый для заполненных
    }

    const isPast = dayjs(date).isBefore(dayjs(), "day");
    if (isPast) {
      return { backgroundColor: "#fecaca", color: "#991b1b" }; // Красный для пропущенных
    }

    return {};
  };

  const form = useForm<FormValues>({
    initialValues: {
      date: new Date(),
      up: "",
      rn: "",
      en: "",
      pb: "",
      pl: "",
      dw: "",
    },
    validate: {
      date: (value) => (value ? null : "Дата обязательна"),
    },
  });

  const handleSubmit = async (values: FormValues) => {
    if (!user) {
      setError("Вы должны быть авторизованы.");
      return;
    }

    try {
      await createSadhanaResult({
        date: values.date!.toISOString().split("T")[0],
        up: values.up || undefined,
        rn: typeof values.rn === "number" ? values.rn : undefined,
        en: values.en || undefined,
        pb: typeof values.pb === "number" ? values.pb : undefined,
        pl: typeof values.pl === "number" ? values.pl : undefined,
        dw: values.dw || undefined,
        user: user.id,
      });
      setSuccess(true);
      setError("");
      form.reset();
      // Обновляем список результатов после отправки
      loadSadhanaResults();
    } catch (err: any) {
      setError(err.message || "Ошибка при отправке садханы");
    }
  };

  return (
    <Container size="sm">
      <Text size="xl" fw={700} mb="md">
        Отправить садхану
      </Text>
      {error && (
        <Alert color="red" title="Ошибка" mb="md">
          {error}
        </Alert>
      )}
      {success && (
        <Alert
          color="green"
          title="Успех"
          mb="md"
          onClose={() => setSuccess(false)}
        >
          Садхана успешно отправлена!
        </Alert>
      )}
      <Calendar
        mb="md"
        getDayProps={(date) => ({
          selected: dayjs(date).isSame(form.values.date, "date"),
          onClick: () => form.setFieldValue("date", dayjs(date).toDate()),
        })}
      />
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput
          label="Время подъёма (hh:mm)"
          placeholder="06:00"
          mb="sm"
          {...form.getInputProps("up")}
        />
        <NumberInput
          label="Круги (общее число)"
          min={0}
          mb="sm"
          {...form.getInputProps("rn")}
        />
        <TextInput
          label="Время окончания 16 кругов (hh:mm)"
          placeholder="07:30"
          mb="sm"
          {...form.getInputProps("en")}
        />
        <NumberInput
          label="Чтение книг Прабхупады (мин)"
          min={0}
          mb="sm"
          {...form.getInputProps("pb")}
        />
        <NumberInput
          label="Слушание лекций Прабхупады (мин)"
          min={0}
          mb="sm"
          {...form.getInputProps("pl")}
        />
        <TextInput
          label="Время отбоя (hh:mm)"
          placeholder="22:00"
          mb="sm"
          {...form.getInputProps("dw")}
        />
        <Group justify="flex-end" mt="md">
          <Button type="submit" color="blue">
            Отправить садхану
          </Button>
        </Group>
      </form>
    </Container>
  );
};

export default SendSadhanaPage;
