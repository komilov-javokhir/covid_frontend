import { useState } from 'react';
import { Layout } from '../../components/layout';
import { Card, Button, Input, Modal, Badge, Table, Select } from '../../components/ui';
import type { Patient, PatientStatus } from '../../types/patient';

// Mock data for demonstration
const mockPatients: Patient[] = [
  {
    id: '1',
    first_name: 'John',
    last_name: 'Doe',
    date_of_birth: '1990-05-15',
    gender: 'MALE',
    phone_number: '+998901234567',
    email: 'john@example.com',
    status: 'ACTIVE',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    first_name: 'Jane',
    last_name: 'Smith',
    date_of_birth: '1985-08-20',
    gender: 'FEMALE',
    phone_number: '+998901234568',
    email: 'jane@example.com',
    status: 'RECOVERED',
    created_at: '2024-01-14T10:00:00Z',
    updated_at: '2024-01-14T10:00:00Z',
  },
  {
    id: '3',
    first_name: 'Robert',
    last_name: 'Johnson',
    date_of_birth: '1978-12-03',
    gender: 'MALE',
    phone_number: '+998901234569',
    status: 'ACTIVE',
    created_at: '2024-01-13T10:00:00Z',
    updated_at: '2024-01-13T10:00:00Z',
  },
];

const statusColors: Record<PatientStatus, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  ACTIVE: 'warning',
  RECOVERED: 'success',
  DECEASED: 'danger',
  TRANSFERRED: 'info',
};

export default function PatientsPage() {
  const [patients] = useState<Patient[]>(mockPatients);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = patients.filter(
    (p) =>
      p.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.last_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone_number.includes(searchQuery)
  );

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const columns = [
    {
      key: 'name',
      header: 'Patient',
      render: (p: Patient) => (
        <div>
          <p className="font-medium">{p.first_name} {p.last_name}</p>
          <p className="text-xs text-gray-500">{p.phone_number}</p>
        </div>
      ),
    },
    {
      key: 'date_of_birth',
      header: 'Date of Birth',
      hideOnMobile: true,
      render: (p: Patient) => new Date(p.date_of_birth).toLocaleDateString(),
    },
    {
      key: 'gender',
      header: 'Gender',
      hideOnMobile: true,
    },
    {
      key: 'status',
      header: 'Status',
      render: (p: Patient) => (
        <Badge variant={statusColors[p.status]}>{p.status}</Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (p: Patient) => (
        <Button size="sm" variant="ghost" onClick={() => handleViewPatient(p)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <Layout title="Patients">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Search patients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Patient
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <MiniStat label="Total" value={patients.length} />
        <MiniStat label="Active" value={patients.filter(p => p.status === 'ACTIVE').length} color="yellow" />
        <MiniStat label="Recovered" value={patients.filter(p => p.status === 'RECOVERED').length} color="green" />
        <MiniStat label="Transferred" value={patients.filter(p => p.status === 'TRANSFERRED').length} color="blue" />
      </div>

      {/* Table */}
      <Card padding="none">
        <div className="p-4 sm:p-0 sm:pt-4">
          <Table
            columns={columns}
            data={filteredPatients}
            keyField="id"
            onRowClick={handleViewPatient}
            emptyMessage="No patients found"
          />
        </div>
      </Card>

      {/* Add/View Patient Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedPatient(null);
        }}
        title={selectedPatient ? 'Patient Details' : 'Add New Patient'}
        size="lg"
      >
        {selectedPatient ? (
          <PatientDetails patient={selectedPatient} />
        ) : (
          <PatientForm onClose={() => setIsModalOpen(false)} />
        )}
      </Modal>
    </Layout>
  );
}

// Mini stat component
function MiniStat({ label, value, color = 'gray' }: { label: string; value: number; color?: string }) {
  const colors: Record<string, string> = {
    gray: 'bg-gray-100 text-gray-900',
    yellow: 'bg-yellow-100 text-yellow-900',
    green: 'bg-green-100 text-green-900',
    blue: 'bg-blue-100 text-blue-900',
  };

  return (
    <div className={`rounded-lg p-3 sm:p-4 ${colors[color]}`}>
      <p className="text-2xl sm:text-3xl font-bold">{value}</p>
      <p className="text-xs sm:text-sm opacity-75">{label}</p>
    </div>
  );
}

// Patient Details Component
function PatientDetails({ patient }: { patient: Patient }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-xl font-bold text-gray-600">
            {patient.first_name[0]}{patient.last_name[0]}
          </span>
        </div>
        <div>
          <h3 className="text-lg font-semibold">{patient.first_name} {patient.last_name}</h3>
          <Badge variant={statusColors[patient.status]}>{patient.status}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
        <InfoItem label="Phone" value={patient.phone_number} />
        <InfoItem label="Email" value={patient.email || 'N/A'} />
        <InfoItem label="Date of Birth" value={new Date(patient.date_of_birth).toLocaleDateString()} />
        <InfoItem label="Gender" value={patient.gender} />
        <InfoItem label="Address" value={patient.address || 'N/A'} />
        <InfoItem label="Registered" value={new Date(patient.created_at).toLocaleDateString()} />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
        <Button fullWidth variant="secondary">Edit Patient</Button>
        <Button fullWidth variant="primary">View Medical Records</Button>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-500 uppercase">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  );
}

// Patient Form Component
function PatientForm({ onClose }: { onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="First Name" required placeholder="John" />
        <Input label="Last Name" required placeholder="Doe" />
      </div>

      <Input label="Phone Number" type="tel" required placeholder="+998901234567" />
      <Input label="Email" type="email" placeholder="john@example.com" />
      <Input label="Date of Birth" type="date" required />

      <Select
        label="Gender"
        options={[
          { value: 'MALE', label: 'Male' },
          { value: 'FEMALE', label: 'Female' },
          { value: 'OTHER', label: 'Other' },
        ]}
        placeholder="Select gender"
      />

      <Input label="Address" placeholder="123 Main St, City" />

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button type="button" variant="secondary" fullWidth onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" fullWidth isLoading={isSubmitting}>
          Add Patient
        </Button>
      </div>
    </form>
  );
}
