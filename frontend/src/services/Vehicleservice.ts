// src/services/vehicleService.ts
import axios from "axios";

const BASE = "http://localhost:8080/api/vehicles";

export interface Vehicle {
  vehicleId?:          number;
  registrationNumber?: string;
  makeModel?:          string;
  category?:           string;
  capacity?:           number;
  driverName?:         string;
  fuelType?:           string;
  insuranceExpiry?:    string;
  serviceDueDate?:     string;
  status?:             string;
  branchId?:           number;
  branchName?:         string;
}

const vehicleService = {
  getAllVehicles: async (): Promise<Vehicle[]> => {
    const res = await axios.get<Vehicle[]>(BASE);
    return res.data;
  },

  getVehicleById: async (id: number): Promise<Vehicle> => {
    const res = await axios.get<Vehicle>(`${BASE}/${id}`);
    return res.data;
  },

  createVehicle: async (vehicle: Partial<Vehicle>): Promise<Vehicle> => {
    const res = await axios.post<Vehicle>(BASE, vehicle);
    return res.data;
  },

  updateVehicle: async (id: number, vehicle: Partial<Vehicle>): Promise<Vehicle> => {
    const res = await axios.put<Vehicle>(`${BASE}/${id}`, vehicle);
    return res.data;
  },

  deleteVehicle: async (id: number): Promise<void> => {
    await axios.delete(`${BASE}/${id}`);
  },

  searchVehicles: async (q: string): Promise<Vehicle[]> => {
    const res = await axios.get<Vehicle[]>(`${BASE}/search`, { params: { q } });
    return res.data;
  },

  getVehiclesByBranch: async (branchId: number): Promise<Vehicle[]> => {
    const res = await axios.get<Vehicle[]>(`${BASE}/branch/${branchId}`);
    return res.data;
  },
};

export default vehicleService;