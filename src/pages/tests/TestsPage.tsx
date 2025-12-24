import { useState } from 'react';
import { Layout } from '../../components/layout';
import { Card, Button, Input, Modal, Badge, Table, Select } from '../../components/ui';

interface CovidTest {
  id: string;
  patient_name: string;
  test_type: 'PCR' | 'ANTIGEN' | 'ANTIBODY';
  result: 'POSITIVE' | 'NEGATIVE' | 'PENDING';
  test_date: string;
  result_date?: string;
}

const mockTests: CovidTest[] = [
  { id: '1', patient_name: 'John Doe', test_type: 'PCR', result: 'NEGATIVE', test_date: '2024-01-15', result_date: '2024-01-16' },
  { id: '2', patient_name: 'Jane Smith', test_type: 'ANTIGEN', result: 'POSITIVE', test_date: '2024-01-14', result_date: '2024-01-14' },
  { id: '3', patient_name: 'Robert Johnson', test_type: 'PCR', result: 'PENDING', test_date: '2024-01-16' },
  { id: '4', patient_name: 'Emily Davis', test_type: 'ANTIBODY', result: 'NEGATIVE', test_date: '2024-01-13', result_date: '2024-01-14' },
];

const resultColors = {
  POSITIVE: 'danger',
  NEGATIVE: 'success',
  PENDING: 'warning',
} as const;

const testTypeColors = {
  PCR: 'info',
  ANTIGEN: 'default',
  ANTIBODY: 'default',
} as const;

export default function TestsPage() {
  const [tests] = useState<CovidTest[]>(mockTests);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterResult, setFilterResult] = useState('');

  const filteredTests = tests.filter((t) => {
    const matchesSearch = t.patient_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = !filterResult || t.result === filterResult;
    return matchesSearch && matchesFilter;
  });

  const columns = [
    {
      key: 'patient',
      header: 'Patient',
      render: (t: CovidTest) => (
        <div>
          <p className="font-medium">{t.patient_name}</p>
          <p className="text-xs text-gray-500">ID: {t.id}</p>
        </div>
      ),
    },
    {
      key: 'test_type',
      header: 'Type',
      render: (t: CovidTest) => <Badge variant={testTypeColors[t.test_type]}>{t.test_type}</Badge>,
    },
    {
      key: 'test_date',
      header: 'Test Date',
      hideOnMobile: true,
      render: (t: CovidTest) => new Date(t.test_date).toLocaleDateString(),
    },
    {
      key: 'result',
      header: 'Result',
      render: (t: CovidTest) => <Badge variant={resultColors[t.result]}>{t.result}</Badge>,
    },
    {
      key: 'result_date',
      header: 'Result Date',
      hideOnMobile: true,
      render: (t: CovidTest) => t.result_date ? new Date(t.result_date).toLocaleDateString() : '-',
    },
  ];

  return (
    <Layout title="COVID Tests">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <div className="flex-1">
          <Input
            placeholder="Search by patient name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select
            value={filterResult}
            onChange={(e) => setFilterResult(e.target.value)}
            options={[
              { value: '', label: 'All Results' },
              { value: 'POSITIVE', label: 'Positive' },
              { value: 'NEGATIVE', label: 'Negative' },
              { value: 'PENDING', label: 'Pending' },
            ]}
          />
          <Button onClick={() => setIsModalOpen(true)}>
            <svg className="w-4 h-4 sm:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">New Test</span>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card padding="sm" className="text-center">
          <p className="text-2xl sm:text-3xl font-bold text-green-600">
            {tests.filter(t => t.result === 'NEGATIVE').length}
          </p>
          <p className="text-xs sm:text-sm text-gray-500">Negative</p>
        </Card>
        <Card padding="sm" className="text-center">
          <p className="text-2xl sm:text-3xl font-bold text-red-600">
            {tests.filter(t => t.result === 'POSITIVE').length}
          </p>
          <p className="text-xs sm:text-sm text-gray-500">Positive</p>
        </Card>
        <Card padding="sm" className="text-center">
          <p className="text-2xl sm:text-3xl font-bold text-yellow-600">
            {tests.filter(t => t.result === 'PENDING').length}
          </p>
          <p className="text-xs sm:text-sm text-gray-500">Pending</p>
        </Card>
      </div>

      {/* Table */}
      <Card padding="none">
        <div className="p-4 sm:p-0 sm:pt-4">
          <Table
            columns={columns}
            data={filteredTests}
            keyField="id"
            emptyMessage="No tests found"
          />
        </div>
      </Card>

      {/* New Test Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register New COVID Test"
        size="md"
      >
        <NewTestForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </Layout>
  );
}

function NewTestForm({ onClose }: { onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Patient Name" required placeholder="Search patient..." />

      <Select
        label="Test Type"
        required
        options={[
          { value: 'PCR', label: 'PCR Test' },
          { value: 'ANTIGEN', label: 'Antigen Test' },
          { value: 'ANTIBODY', label: 'Antibody Test' },
        ]}
        placeholder="Select test type"
      />

      <Input label="Test Date" type="date" required />

      <Select
        label="Result (if available)"
        options={[
          { value: '', label: 'Pending' },
          { value: 'POSITIVE', label: 'Positive' },
          { value: 'NEGATIVE', label: 'Negative' },
        ]}
      />

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button type="button" variant="secondary" fullWidth onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" fullWidth isLoading={isSubmitting}>
          Register Test
        </Button>
      </div>
    </form>
  );
}
