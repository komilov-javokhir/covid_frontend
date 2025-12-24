import apiClient from './client';
import type { Patient, CreatePatientRequest, PatientListResponse } from '../types/patient';

export const patientsApi = {
  getList: async (params?: { limit?: number; offset?: number; search?: string }): Promise<PatientListResponse> => {
    const response = await apiClient.get<PatientListResponse>('/patients', { params });
    return response.data;
  },

  getById: async (id: string): Promise<Patient> => {
    const response = await apiClient.get<Patient>(`/patients/${id}`);
    return response.data;
  },

  create: async (data: CreatePatientRequest): Promise<Patient> => {
    const response = await apiClient.post<Patient>('/patients', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreatePatientRequest>): Promise<Patient> => {
    const response = await apiClient.put<Patient>(`/patients/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/patients/${id}`);
  },

  updateStatus: async (id: string, status: string): Promise<Patient> => {
    const response = await apiClient.put<Patient>(`/patients/${id}/status`, { status });
    return response.data;
  },
};

export default patientsApi;
