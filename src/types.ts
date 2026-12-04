// Машина так, как её отдаёт Django REST Framework (GET /api/cars/)
export type CarResponse = {
  id: number;
  brand: string;
  model: string;
  color: string;
  registration_number: string;
  model_year: number;
  price: number;
  owner: number | null;
};

// Машина без id и owner: это то, что пользователь вводит в форме
export type Car = {
  brand: string;
  model: string;
  color: string;
  registration_number: string;
  model_year: number;
  price: number;
};

// Для обновления нужны и данные машины, и её id (React Query передаёт в mutate только один аргумент)
export type CarEntry = {
  car: Car;
  id: number;
};
