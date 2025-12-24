import { useState } from 'react';
import { Layout } from '../../components/layout';
import { Card, Button, Input, Modal, Badge } from '../../components/ui';

interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  total_beds: number;
  available_beds: number;
  icu_beds: number;
  icu_available: number;
  status: 'ACTIVE' | 'FULL' | 'LIMITED';
}

const mockHospitals: Hospital[] = [
  {
    id: '1',
    name: 'City General Hospital',
    address: '123 Healthcare Ave, Downtown',
    phone: '+998901234567',
    total_beds: 200,
    available_beds: 45,
    icu_beds: 20,
    icu_available: 5,
    status: 'ACTIVE',
  },
  {
    id: '2',
    name: 'Regional Medical Center',
    address: '456 Medical Blvd, Uptown',
    phone: '+998901234568',
    total_beds: 150,
    available_beds: 10,
    icu_beds: 15,
    icu_available: 2,
    status: 'LIMITED',
  },
  {
    id: '3',
    name: 'University Hospital',
    address: '789 University Rd',
    phone: '+998901234569',
    total_beds: 300,
    available_beds: 0,
    icu_beds: 30,
    icu_available: 0,
    status: 'FULL',
  },
];

const statusColors = {
  ACTIVE: 'success',
  LIMITED: 'warning',
  FULL: 'danger',
} as const;

export default function HospitalsPage() {
  const [hospitals] = useState<Hospital[]>(mockHospitals);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);

  const filteredHospitals = hospitals.filter((h) =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalBeds = hospitals.reduce((sum, h) => sum + h.total_beds, 0);
  const availableBeds = hospitals.reduce((sum, h) => sum + h.available_beds, 0);
  const totalICU = hospitals.reduce((sum, h) => sum + h.icu_beds, 0);
  const availableICU = hospitals.reduce((sum, h) => sum + h.icu_available, 0);

  return (
    <Layout title="Hospitals">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card padding="sm">
          <p className="text-xs sm:text-sm text-gray-500">Total Beds</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{totalBeds}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs sm:text-sm text-gray-500">Available</p>
          <p className="text-xl sm:text-2xl font-bold text-green-600">{availableBeds}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs sm:text-sm text-gray-500">ICU Total</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{totalICU}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs sm:text-sm text-gray-500">ICU Available</p>
          <p className="text-xl sm:text-2xl font-bold text-blue-600">{availableICU}</p>
        </Card>
      </div>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search hospitals..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Hospital Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredHospitals.map((hospital) => (
          <HospitalCard
            key={hospital.id}
            hospital={hospital}
            onClick={() => setSelectedHospital(hospital)}
          />
        ))}
      </div>

      {filteredHospitals.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No hospitals found
        </div>
      )}

      {/* Hospital Details Modal */}
      <Modal
        isOpen={!!selectedHospital}
        onClose={() => setSelectedHospital(null)}
        title="Hospital Details"
        size="lg"
      >
        {selectedHospital && <HospitalDetails hospital={selectedHospital} />}
      </Modal>
    </Layout>
  );
}

function HospitalCard({ hospital, onClick }: { hospital: Hospital; onClick: () => void }) {
  const occupancyRate = Math.round(((hospital.total_beds - hospital.available_beds) / hospital.total_beds) * 100);

  return (
    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{hospital.name}</h3>
          <p className="text-sm text-gray-500">{hospital.address}</p>
        </div>
        <Badge variant={statusColors[hospital.status]}>{hospital.status}</Badge>
      </div>

      {/* Occupancy Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">Bed Occupancy</span>
          <span className="font-medium">{occupancyRate}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${
              occupancyRate > 90 ? 'bg-red-500' : occupancyRate > 70 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
            style={{ width: `${occupancyRate}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-lg font-bold text-gray-900">{hospital.available_beds}</p>
          <p className="text-xs text-gray-500">Available Beds</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-lg font-bold text-blue-600">{hospital.icu_available}</p>
          <p className="text-xs text-gray-500">ICU Available</p>
        </div>
      </div>
    </Card>
  );
}

function HospitalDetails({ hospital }: { hospital: Hospital }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{hospital.name}</h3>
          <p className="text-gray-500">{hospital.address}</p>
        </div>
        <Badge variant={statusColors[hospital.status]} size="md">{hospital.status}</Badge>
      </div>

      {/* Contact */}
      <div className="flex items-center space-x-2 text-gray-600">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <span>{hospital.phone}</span>
      </div>

      {/* Capacity Stats */}
      <div className="grid grid-cols-2 gap-4">
        <StatBox
          label="Regular Beds"
          total={hospital.total_beds}
          available={hospital.available_beds}
        />
        <StatBox
          label="ICU Beds"
          total={hospital.icu_beds}
          available={hospital.icu_available}
          color="blue"
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
        <Button variant="secondary" fullWidth>View Staff</Button>
        <Button variant="primary" fullWidth>View Patients</Button>
      </div>
    </div>
  );
}

function StatBox({
  label,
  total,
  available,
  color = 'green',
}: {
  label: string;
  total: number;
  available: number;
  color?: string;
}) {
  const occupied = total - available;
  const percentage = Math.round((occupied / total) * 100);

  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-sm font-medium text-gray-700 mb-2">{label}</p>
      <div className="flex items-end justify-between mb-2">
        <div>
          <span className={`text-2xl font-bold ${color === 'blue' ? 'text-blue-600' : 'text-green-600'}`}>
            {available}
          </span>
          <span className="text-gray-500"> / {total}</span>
        </div>
        <span className="text-sm text-gray-500">{percentage}% occupied</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color === 'blue' ? 'bg-blue-500' : 'bg-green-500'}`}
          style={{ width: `${100 - percentage}%` }}
        />
      </div>
    </div>
  );
}
