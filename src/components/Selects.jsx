import React, { useState } from 'react';

export const Selects = ({ setSelectedYear, setSelectedMonth }) => {
  const currentYear = new Date().getFullYear();
  const interval = 100;
  
// Generamos los años pasados (anteriores) y futuros (posteriores)
const years = Array.from({ length: interval * 2 + 1 }, (_, index) => {
  // Calculamos el año, usando `currentYear - interval + index`
  return (currentYear - interval + index).toString(); 
});

  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

    const [selectedYear, setYear] = useState(currentYear.toString()); // Inicializamos con el año actual


  const handleYearChange = (e) => {
    const year = e.target.value;
    setYear(year); // Actualizamos el estado del año
    setSelectedYear(e.target.value); // Aseguramos que el valor sea tratado como string
  };

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value);
  };

  return (
    <div className="flex justify-between items-center p-4">
      {/* Selector de Año */}
      <div className="flex flex-col">
        <label htmlFor="year" className="text-sm text-gray-600">Año</label>
        <select 
          id="year"
          className="mt-2 border border-gray-300 rounded-md p-2 text-sm"
          value={selectedYear}
          onChange={handleYearChange}
        >
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {/* Selector de Mes */}
      <div className="flex flex-col">
        <label htmlFor="month" className="text-sm text-gray-600">Mes</label>
        <select 
          id="month" 
          className="mt-2 border border-gray-300 rounded-md p-2 text-sm" 
          onChange={handleMonthChange}
        >
          {months.map((month, index) => (
            <option key={index} value={month}>{month}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Selects;
