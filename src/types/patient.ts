export interface Patient {
  id: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phone_number: string;
  email?: string;
  address?: string;
  status: PatientStatus;
  created_at: string;
  updated_at: string;
}

export type PatientStatus = 'ACTIVE' | 'RECOVERED' | 'DECEASED' | 'TRANSFERRED';

export interface CreatePatientRequest {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phone_number: string;
  email?: string;
  address?: string;
}

export interface PatientListResponse {
  patients: Patient[];
  total: number;
}
