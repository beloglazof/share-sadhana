import {
  Alert,
  Button,
  Center,
  Container,
  NumberInput,
  Stack,
  Table,
  TextInput,
} from '@mantine/core';
import { MiniCalendar } from '@mantine/dates';
import { useForm } from '@mantine/form';
import cx from 'clsx';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import {
  SadhanaResult,
  createSadhanaResult,
  listSadhanaResults,
  updateSadhanaResult,
} from '@/api/sadhanaResults';
import { getCurrentUser } from '@/api/users';
import classes from './Home.module.css';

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

  const getDayProps = (date: string) => {
    const hasData = sadhanaResults.some((result) => result.date === date);
    const isToday = date === today;

    return {
      className: cx(classes.day, { [classes.today]: isToday, [classes.withData]: hasData }),
    };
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
        <Center>
          <MiniCalendar
            numberOfDays={5}
            minDate="2026-04-01"
            maxDate={today}
            value={selectedDate}
            onChange={setSelectedDate}
            getDayProps={getDayProps}
          />
        </Center>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Table variant="vertical">
            <Table.Tbody>
              <Table.Tr>
                <Table.Th>Дата</Table.Th>
                <Table.Td>{selectedDate}</Table.Td>
              </Table.Tr>

              <Table.Tr>
                <Table.Th>UP</Table.Th>
                <Table.Td>
                  <TextInput
                    {...form.getInputProps('up')}
                    key={form.key('up')}
                    placeholder="6:00"
                  />
                </Table.Td>
              </Table.Tr>

              <Table.Tr>
                <Table.Th>RN</Table.Th>

                <Table.Td>
                  <NumberInput {...form.getInputProps('rn')} key={form.key('rn')} min={0} />
                </Table.Td>
              </Table.Tr>

              <Table.Tr>
                <Table.Th>EN</Table.Th>
                <Table.Td>
                  <TextInput
                    {...form.getInputProps('en')}
                    key={form.key('en')}
                    placeholder="7:30"
                  />
                </Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Th>PB</Table.Th>
                <Table.Td>
                  <NumberInput {...form.getInputProps('pb')} key={form.key('pb')} min={0} />
                </Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Th>PL</Table.Th>
                <Table.Td>
                  <NumberInput {...form.getInputProps('pl')} key={form.key('pl')} min={0} />
                </Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Th>DW</Table.Th>
                <Table.Td>
                  <TextInput
                    {...form.getInputProps('dw')}
                    placeholder="22:00"
                    key={form.key('dw')}
                  />
                </Table.Td>
              </Table.Tr>
            </Table.Tbody>
          </Table>
          <Button type="submit" fullWidth mt="md">
            Сохранить
          </Button>
        </form>
      </Stack>
    </Container>
  );
}
