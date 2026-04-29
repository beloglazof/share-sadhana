import { Alert, Center, Container, Stack, Table } from '@mantine/core';
import { MiniCalendar } from '@mantine/dates';
import cx from 'clsx';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import { SadhanaResult, listSadhanaResults } from '@/api/sadhanaResults';
import { getCurrentUser } from '@/api/users';
import classes from './Home.module.css';

export function HomePage() {
  const today = dayjs().format('YYYY-MM-DD');

  const [error, setError] = useState('');
  const [sadhanaResults, setSadhanaResults] = useState<SadhanaResult[]>([]);
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedResult, setSelectedResult] = useState<SadhanaResult | null>(null);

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
  }, []);

  useEffect(() => {
    if (sadhanaResults.length > 0) {
      setSelectedResult(sadhanaResults.find((result) => result.date === selectedDate) || null);
    }
  }, [sadhanaResults, selectedDate]);

  const getDayProps = (date: string) => {
    const hasData = sadhanaResults.some((result) => result.date === date);
    const isToday = date === today;

    return {
      className: cx(classes.day, { [classes.today]: isToday, [classes.withData]: hasData }),
    };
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
        <Table>
          {!selectedResult && <Table.Caption>Нет данных для выбранной даты</Table.Caption>}
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Дата</Table.Th>
              <Table.Th>UP</Table.Th>
              <Table.Th>RN</Table.Th>
              <Table.Th>EN</Table.Th>
              <Table.Th>PB</Table.Th>
              <Table.Th>PL</Table.Th>
              <Table.Th>DW</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            <Table.Tr>
              <Table.Td>{selectedDate}</Table.Td>
              <Table.Td>{selectedResult?.up}</Table.Td>
              <Table.Td>{selectedResult?.rn}</Table.Td>
              <Table.Td>{selectedResult?.en}</Table.Td>
              <Table.Td>{selectedResult?.pb}</Table.Td>
              <Table.Td>{selectedResult?.pl}</Table.Td>
              <Table.Td>{selectedResult?.dw}</Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </Stack>
    </Container>
  );
}
