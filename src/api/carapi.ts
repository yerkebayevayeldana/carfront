import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';
import type { CarResponse, Car, CarEntry } from '../types';

const API = `${import.meta.env.VITE_API_URL}/api/cars/`;

// Читает токен из sessionStorage и готовит заголовки для каждого запроса.
// В Django (simplejwt) токен отправляется в формате "Bearer <токен>".
const getAxiosConfig = (): AxiosRequestConfig => {
  const token = sessionStorage.getItem('jwt');

  return {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  };
};

// GET /api/cars/
export const getCars = async (): Promise<CarResponse[]> => {
  const response = await axios.get(API, getAxiosConfig());
  return response.data;
};

// DELETE /api/cars/{id}/  (Django отвечает 204 No Content)
export const deleteCar = async (id: number): Promise<void> => {
  await axios.delete(`${API}${id}/`, getAxiosConfig());
};

// POST /api/cars/
export const addCar = async (car: Car): Promise<CarResponse> => {
  const response = await axios.post(API, car, getAxiosConfig());
  return response.data;
};

// PUT /api/cars/{id}/
export const updateCar = async (carEntry: CarEntry): Promise<CarResponse> => {
  const response = await axios.put(`${API}${carEntry.id}/`, carEntry.car, getAxiosConfig());
  return response.data;
};
