import type { Car } from '../types';

export const emptyCar: Car = {
  brand: '',
  model: '',
  color: '',
  registration_number: '',
  model_year: 0,
  price: 0,
};

// Поля Year и Price должны уходить на сервер числами, а input даёт строку
const numberFields = ['model_year', 'price'];

export const updateCarField = (car: Car, name: string, value: string): Car => ({
  ...car,
  [name]: numberFields.includes(name) ? Number(value) || 0 : value,
});
