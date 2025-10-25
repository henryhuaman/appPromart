import React from 'react'

export const DiaMes = ({ selectedYear, selectedMonth }) => {
  const year = parseInt(selectedYear, 10); // Convertimos el año a número entero

  // Mapeo de los nombres de los meses a sus índices correspondientes (0-11)
  const monthNames = {
    'Enero': 0,
    'Febrero': 1,
    'Marzo': 2,
    'Abril': 3,
    'Mayo': 4,
    'Junio': 5,
    'Julio': 6,
    'Agosto': 7,
    'Septiembre': 8,
    'Octubre': 9,
    'Noviembre': 10,
    'Diciembre': 11,
  };

  const monthIndex = monthNames[selectedMonth]; // Convertir el nombre del mes a su índice

  // Función para obtener el número de días de un mes específico
  const getDaysInMonth = (year, month) => {
    // Creamos una nueva fecha para el primer día del siguiente mes
    const date = new Date(year, month + 1, 0); // El mes está basado en 0 (0 para enero, 1 para febrero, etc.)
    return date.getDate(); // Devuelve el último día del mes, que es el número de días
  };

  return (
    <div className="flex justify-center bg-sky-100 p-4 rounded-2xl">
      {/* Mostrar los días del mes */}
      <p className='text-blue-800/100'>
        {selectedMonth} de {selectedYear} tiene {getDaysInMonth(year, monthIndex)} días.
      </p>
    </div>
  );
};
