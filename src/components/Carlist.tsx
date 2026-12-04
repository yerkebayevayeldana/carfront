import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import { getCars, deleteCar } from '../api/carapi';
import type { CarResponse } from '../types';
import AddCar from './AddCar';
import EditCar from './EditCar';

type CarlistProps = {
  logOut?: () => void;
};

function Carlist({ logOut }: CarlistProps) {
  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const queryClient = useQueryClient();

  const { data, error, isLoading } = useQuery({
    queryKey: ['cars'],
    queryFn: getCars,
  });

  const { mutate } = useMutation(deleteCar, {
    onSuccess: () => {
      setOpen(true);
      queryClient.invalidateQueries(['cars']);
    },
    onError: (err) => {
      console.error(err);
      // 403: удалять машины может только администратор (роль из лабы 4)
      setErrorMessage('Delete failed: only admin can delete cars');
    },
  });

  const columns: GridColDef[] = [
    { field: 'brand', headerName: 'Brand', width: 200 },
    { field: 'model', headerName: 'Model', width: 200 },
    { field: 'color', headerName: 'Color', width: 200 },
    { field: 'registration_number', headerName: 'Reg.nr.', width: 150 },
    { field: 'model_year', headerName: 'Model Year', width: 150 },
    { field: 'price', headerName: 'Price', width: 150 },
    {
      field: 'edit',
      headerName: '',
      width: 90,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      disableExport: true,
      renderCell: (params: GridRenderCellParams<CarResponse>) => (
        <EditCar cardata={params.row} />
      ),
    },
    {
      field: 'delete',
      headerName: '',
      width: 90,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      disableExport: true,
      renderCell: (params: GridRenderCellParams<CarResponse>) => (
        <Tooltip title="Delete car">
          <IconButton
            aria-label="delete"
            size="small"
            color="error"
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete ${params.row.brand} ${params.row.model}?`)) {
                mutate(params.row.id);
              }
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  // Сначала проверяем загрузку и ошибку (в книге порядок проверок приводил к вечному "Loading...")
  if (isLoading) {
    return <span>Loading...</span>;
  } else if (error || !data) {
    return <span>Error when fetching cars...</span>;
  } else {
    return (
      <>
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
          <AddCar />
          <Button onClick={logOut}>Log out</Button>
        </Stack>
        <DataGrid
          rows={data}
          columns={columns}
          disableRowSelectionOnClick={true}
          getRowId={(row) => row.id}
          showToolbar
        />
        <Snackbar
          open={open}
          autoHideDuration={2000}
          onClose={() => setOpen(false)}
          message="Car deleted"
        />
        <Snackbar
          open={errorMessage !== ''}
          autoHideDuration={3000}
          onClose={() => setErrorMessage('')}
          message={errorMessage}
        />
      </>
    );
  }
}

export default Carlist;
