import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import type { Car } from '../types';

type DialogFormProps = {
  car: Car;
  handleChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

// Поля формы на MUI TextField. Stack ставит между ними отступы.
// Используются и в окне "New Car", и в окне "Edit".
function CarDialogContent({ car, handleChange }: DialogFormProps) {
  return (
    <DialogContent>
      <Stack spacing={2} sx={{ mt: 1 }}>
        <TextField label="Brand" name="brand" value={car.brand} onChange={handleChange} />
        <TextField label="Model" name="model" value={car.model} onChange={handleChange} />
        <TextField label="Color" name="color" value={car.color} onChange={handleChange} />
        <TextField label="Year" name="model_year" value={car.model_year} onChange={handleChange} />
        <TextField label="Reg.nr." name="registration_number" value={car.registration_number} onChange={handleChange} />
        <TextField label="Price" name="price" value={car.price} onChange={handleChange} />
      </Stack>
    </DialogContent>
  );
}

export default CarDialogContent;
