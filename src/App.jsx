import React, { use, useEffect, useState } from 'react';
import { Selects } from '../src/components/Selects.jsx';
import { DiaMes } from './components/DiaMes.jsx';
import { Producto } from './components/Producto.jsx';
import { ProductoController } from './controller/producto-controller.js';


export const App = () => {

  const [inputValue, setInputValue] = useState("");
  const [visible, setVisible] = useState(false);

  const [searchedSKU, setSearchedSKU] = useState(null);

  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear.toString());
  const [selectedMonth, setSelectedMonth] = useState("Enero");

 const [productoController, setProductoController] = useState(null)
   useEffect(() => {
        const initializeController = async () => {
            const controller = new ProductoController();
            await controller.inicializar(); 
            setProductoController(controller);
        };

        // Llamamos la función asíncrona para inicializar los productos
        initializeController();
    }, []); 

  const handleVisible=() => {
    try {
      
      const result = productoController.getProductoBySKU(inputValue);  // Llamamos al método de búsqueda
      if (result) {
        setSearchedSKU(result);
      } else {
        setSearchedSKU("Producto no encontrado");
      }
      
    } catch (err) {
      
      setSearchedSKU("No se pudo encontrar el producto.");  // Si ocurre un error, mostramos un mensaje
    }
    setVisible(true);

    setTimeout(() => {
      setVisible(false);
    }, 3000);
  }

  const handleSearch = async (e) => {
    setInputValue(e.target.value);
    
  };


      // Mientras no se haya inicializado el controlador, mostramos un spinner o mensaje
    if (!productoController) {
        return <div>Loading...</div>;  // Puedes colocar aquí un spinner o mensaje de carga
    }


  return (
      <>
        <header className="p-5 text-black bg-white-500 shadow-md flex justify-between z-10 relative">
          <a href="" className='gap-x-4 flex items-center text-4xl font-bold'>  
              
               <img class="w-20 h-15" src="../src/assets/SGP2.png" alt="SGP" />
          </a>
          <ul className="flex items-center bg-black p-[10px] text-white rounded-2xl ">
            <li><img className="w-6 h-6" src="../src/assets/lupa.svg"alt="imagen"></img>
            </li>
            <li className="ml-2">Consulta producto</li>
            <li className="ml-6 bg-white px-[6px] text-black rounded-md">Activo</li>
          </ul>
        </header>
      <main className='bg-white'>
        <div className="p-10">
          <img className="w-24 h-12" src="../src/assets/promart2.webp" alt="promart" />
        </div>
        <div className="flex justify-center min-h-screen">
          <div className="space-y-4 gap-y-4 font-bold w-1/2">
            
            <div className="my-8 flex justify-center text-3xl m-5">
              <h1>
                Perecibles Promart
              </h1>
            </div>
            <div className="p-4 bg-white text-black shadow-md rounded-2xl">
              <div>
                <div>
                  <span className="flex">
                    <img className="w-6 h-6 " src="../src/assets/lupa.svg"alt="imagen"></img>
                    <h2 className="ml-2">Busqueda por SKU</h2>
                  </span>
                  <span className="inline-block my-2 text-gray-400 text-sm">Introduce el codigo sku del perecible que deseas consultar</span>
                </div>
                <div>
                  <div className="flex items-center gap-x-2">
                    <input className="border border-gray-300 rounded-md p-2 w-full h-8" value={inputValue} onChange={handleSearch} type="number" placeholder="Introduce un sku" />
                    <button className=" bg-gray-600 text-white px-4 rounded-md h-8" onClick={handleVisible}>Buscar</button>
                  </div>
            
                </div>
              </div>
            </div>
            <div className="p-4 bg-white text-black shadow-md rounded-2xl">
              <div>
                <div>
                  <span className="flex">
                    <h2 className="ml-2">Seleccionar Año y Mes</h2>
                  </span>
                  <span className="inline-block my-2 text-gray-400 text-sm">Consulta cuantos días tiene un mes específico</span>
                </div>
                <Selects setSelectedYear={setSelectedYear} setSelectedMonth={setSelectedMonth}/>
                <DiaMes selectedYear={selectedYear} selectedMonth={selectedMonth}/>

              </div>
            </div>

          </div>
        
        </div>
        {
          visible && (<Producto searchedSKU={searchedSKU}/>)
        }
      </main>
      
      </>
  )
}

