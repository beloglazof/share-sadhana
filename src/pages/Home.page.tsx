import {
  Alert,
  Button,
  Container,
  Grid,
  Indicator,
  NumberInput,
  Stack,
  Tooltip,
} from '@mantine/core';
import { DatePickerInput, TimePicker } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { CalendarBlankIcon, QuestionIcon } from '@phosphor-icons/react';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import {
  SadhanaResult,
  createSadhanaResult,
  listSadhanaResults,
  updateSadhanaResult,
} from '@/api/sadhanaResults';
import { getCurrentUser } from '@/api/users';

interface FormValues {
  date: string;
  up: string;
  rn: number;
  en: string;
  pb: number;
  pl: number;
  dw: string;
}

export function HomePage() {
  const today = dayjs().format('YYYY-MM-DD');

  const [error, setError] = useState('');
  const [sadhanaResults, setSadhanaResults] = useState<SadhanaResult[]>([]);
  const [selectedDate, setSelectedDate] = useState(today);

  const user = getCurrentUser();
  const loadSadhanaResults = async (userId: string) => {
    try {
      const results = await listSadhanaResults(userId);
      setSadhanaResults(results);
    } catch (err) {
      setError('Ошибка загрузки данных садханы');
    }
  };

  useEffect(() => {
    if (user) {
      loadSadhanaResults(user.id);
    }
    // oxlint-disable-next-line eslint-plugin-react-hooks/exhaustive-deps
  }, []);

  const form = useForm<FormValues>({
    mode: 'uncontrolled',
    initialValues: {
      date: selectedDate,
      up: '',
      rn: 0,
      en: '',
      pb: 0,
      pl: 0,
      dw: '',
    },
  });

  useEffect(() => {
    if (sadhanaResults.length > 0) {
      const result = sadhanaResults.find((result) => result.date === selectedDate) || null;

      form.setValues({
        date: selectedDate,
        up: result?.up || '',
        rn: result?.rn || 0,
        en: result?.en || '',
        pb: result?.pb || 0,
        pl: result?.pl || 0,
        dw: result?.dw || '',
      });
    }
  }, [sadhanaResults, selectedDate]);

  const renderDay = (date: string) => {
    const day = dayjs(date).date();
    const hasData = sadhanaResults.some((result) => result.date === date);

    return (
      <Indicator size={6} color="lime.6" disabled={!hasData}>
        <div>{day}</div>
      </Indicator>
    );
  };

  const handleSubmit = async (values: FormValues) => {
    if (!user) {
      setError('Вы должны быть авторизованы.');
      return;
    }

    try {
      const result = sadhanaResults.find((result) => result.date === selectedDate) || null;

      const data = {
        ...values,
        user: user.id,
      };

      if (result) {
        await updateSadhanaResult(result.id, data);
      } else {
        await createSadhanaResult(data);
      }

      setError('');
      form.reset();

      loadSadhanaResults(user.id);
    } catch (err: any) {
      setError(err.message || 'Ошибка при отправке садханы');
    }
  };

  return (
    <Container size="sm">
      {error && (
        <Alert color="red" title="Ошибка" mb="md">
          {error}
        </Alert>
      )}
      <Stack gap="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Grid columns={2}>
            <Grid.Col span={2}>
              <DatePickerInput
                size="sm"
                variant="filled"
                valueFormat="DD MMM YYYY"
                leftSection={<CalendarBlankIcon size={18} />}
                leftSectionPointerEvents="none"
                maxLevel="month"
                minDate="2026-05-01"
                maxDate={today}
                value={selectedDate}
                onChange={(date) => date && setSelectedDate(date)}
                renderDay={renderDay}
                highlightToday
              />
            </Grid.Col>
            <Grid.Col span={{ base: 2, xs: 1 }}>
              <TimePicker
                {...form.getInputProps('up')}
                key={form.key('up')}
                leftSection="UP"
                rightSectionWidth={48}
                rightSection={
                  <Tooltip
                    label="Подъём (rising)"
                    events={{ touch: true, hover: true, focus: true }}
                  >
                    <QuestionIcon />
                  </Tooltip>
                }
                size="lg"
                variant="filled"
                withDropdown
              />
            </Grid.Col>
            <Grid.Col span={{ base: 2, xs: 1 }}>
              <TimePicker
                {...form.getInputProps('dw')}
                key={form.key('dw')}
                leftSection="DW"
                rightSectionWidth={48}
                rightSection={
                  <Tooltip label="Отбой (rest)" events={{ touch: true, hover: true, focus: true }}>
                    <QuestionIcon />
                  </Tooltip>
                }
                size="lg"
                variant="filled"
                withDropdown
              />
            </Grid.Col>
            <Grid.Col span={{ base: 2, xs: 1 }}>
              <NumberInput
                {...form.getInputProps('rn')}
                key={form.key('rn')}
                leftSection="RN"
                rightSectionWidth={48}
                rightSection={
                  <Tooltip
                    label="Общее число кругов (total number of rounds)"
                    w={200}
                    events={{ touch: true, hover: true, focus: true }}
                    multiline
                  >
                    <QuestionIcon />
                  </Tooltip>
                }
                min={0}
                size="lg"
                variant="filled"
                selectAllOnFocus
                hideControls
              />
            </Grid.Col>
            <Grid.Col span={{ base: 2, xs: 1 }}>
              <TimePicker
                {...form.getInputProps('en')}
                key={form.key('en')}
                leftSection="EN"
                rightSectionWidth={48}
                rightSection={
                  <Tooltip
                    label="Время окончания 16 кругов (the time when finished 16 rounds)"
                    w={200}
                    events={{ touch: true, hover: true, focus: true }}
                    multiline
                  >
                    <QuestionIcon />
                  </Tooltip>
                }
                size="lg"
                variant="filled"
                withDropdown
              />
            </Grid.Col>
            <Grid.Col span={{ base: 2, xs: 1 }}>
              <NumberInput
                {...form.getInputProps('pb')}
                key={form.key('pb')}
                min={0}
                leftSection="PB"
                rightSectionWidth={48}
                rightSection={
                  <Tooltip
                    label="Чтение книг Шрилы Прабхупады, минуты (reading Srila Prabhupada's books, min)"
                    w={200}
                    events={{ touch: true, hover: true, focus: true }}
                    multiline
                  >
                    <QuestionIcon />
                  </Tooltip>
                }
                size="lg"
                variant="filled"
                selectAllOnFocus
                hideControls
              />
            </Grid.Col>
            <Grid.Col span={{ base: 2, xs: 1 }}>
              <NumberInput
                {...form.getInputProps('pl')}
                key={form.key('pl')}
                min={0}
                leftSection="PL"
                rightSectionWidth={48}
                rightSection={
                  <Tooltip
                    label="Слушание лекций Шрилы Прабхупады, минуты (listening to Srila Prabhupada's lectures, min)"
                    w={200}
                    events={{ touch: true, hover: true, focus: true }}
                    multiline
                  >
                    <QuestionIcon />
                  </Tooltip>
                }
                size="lg"
                variant="filled"
                selectAllOnFocus
                hideControls
              />
            </Grid.Col>
          </Grid>
          <Button
            type="submit"
            mt="md"
            size="lg"
            fullWidth
          >
            Сохранить
          </Button>
        </form>
      </Stack>
    </Container>
  );
}
