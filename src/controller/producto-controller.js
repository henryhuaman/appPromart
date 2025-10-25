import { Producto } from "../services/producto";
import { ProductoService } from "../services/producto-service";
import _ from 'lodash';


export class ProductoController {
    constructor() {
        this.productoService = new ProductoService();
        this.productos = [];
    }

    async inicializar() {
        
        const libros = await this.productoService.readTwoFiles("SKU.xlsx","EANN_.xlsx");

        const map = new Map();
        const productos1 = libros.file1Data.map(item => {
                        const producto = new Producto();
                        producto.SKU = item['SKU'];
                        producto.descArticulo = item['Descrip Articulo'];
                        producto.proveedor = item['PROVEEDOR'];
                        producto.area = item['AREA'];
                        producto.tiempoVidaUtil = parseInt(item['TIEMPO VIDA ÚLTIL'].split(' ')[0]); // Extraemos solo el número
                        producto.tiempoDias = item['TIEMPO EN DIAS'];
                        producto.estado = item['Estado'];
                        if(typeof item['FECHA DE CARGA ATRIBUTO'] === 'number'){
                            const startDate = new Date(1900, 11, 30); // El 31 de diciembre de 1899
                            producto.fechaDeCargaAtributo = new Date(startDate.setDate(startDate.getDate() + item['FECHA DE CARGA ATRIBUTO']));
                        }else{
                            producto.fechaDeCargaAtributo = item['FECHA DE CARGA ATRIBUTO'];
                        }
                        
                        return producto;
                    });
        const productos2 = libros.file2Data.map(item => {
            const producto = new Producto();
            producto.SKU = parseInt(item['SKU'],10);
            producto.EANN = item['COD_BARRAS'];
            producto.codSuc = item['COD_SUC'];
            producto.nomSuc = item['NOM_SUC'];
            producto.codArea = item['COD_AREA'];
            producto.desArea = item['DES_AREA'];
            producto.desProd = item['DES_PROD'];
            producto.unidadesOH = item['UNIDADES_OH'];
            producto.costoOH = item['COSTO_OH'];
            producto.unidadesOOOC = item['UNIDADES_OO_OC'];
            producto.costoOOOC = item['COSTO_OO_OC'];
            producto.unidadesOOTR = item['UNIDADES_OO_TR'];
            producto.costoOOTR = item['COSTO_OO_TR'];
            producto.fechaFin = item['FECHA_FIN'];
            return producto;
        });

        productos1.forEach(producto => {
            if (!map.has(producto.SKU)) {
                map.set(producto.SKU, { ...producto });
            } else {
                // Si ya existe, combinar las propiedades
                Object.keys(producto).forEach(key => {
                    // Solo sobrescribir si el valor no es undefined o null
                    if (producto[key] !== undefined && producto[key] !== null) {
                        map.get(producto.SKU)[key] = producto[key];
                    }
                });
            }
        });

        // Procesar productos2 y hacer merge
        productos2.forEach(producto => {
            if (map.has(producto.SKU)) {
                // Si existe, combinar las propiedades
                Object.keys(producto).forEach(key => {
                    if (producto[key] !== undefined && producto[key] !== null) {
                        map.get(producto.SKU)[key] = producto[key];
                    }
                });
            } else {
                // Si no existe, agregar nuevo
                map.set(producto.SKU, { ...producto });
            }
        });

        this.productos = Array.from(map.values());
        
    }


    getProductoBySKU(sku) {
        const keyToSearch = sku.trim().toString();
        const producto = this.productos.find(item => 
        (item.SKU && item.SKU.toString().trim() === keyToSearch) || 
        (item.EANN && item.EANN.toString().trim() === keyToSearch)
        );

        console.log('Producto encontrado:', producto);
        
        return producto || null;
    }
    
}