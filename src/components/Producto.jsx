import React from 'react'

export const Producto = ({searchedSKU}) => {


  return (
    <div className='fixed bottom-5 right-5 rounded-md shadow-md p-4 bg-white border-2 border-green-200 shadow-lg z-8 h-50 w-96'>
        <p className="text-blue-800">Producto encontrado: {searchedSKU.descArticulo ? searchedSKU.descArticulo : (searchedSKU.desProd || "No disponible")}  (SKU: {searchedSKU.SKU})</p>
        <p className="text-green-600">Vida útil:{} {searchedSKU.tiempoVidaUtil? `${parseInt(searchedSKU.tiempoVidaUtil,10)/12<1? ``: `${parseInt(searchedSKU.tiempoVidaUtil,10)/12} años y `} ${parseInt(searchedSKU.tiempoVidaUtil,10)%12} meses`: "No disponible"}</p>
    </div>
  )
}
