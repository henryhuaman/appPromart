import * as XLSX from 'xlsx';

export class ProductoService {
    
    async readTwoFiles(file1, file2) {
    try {
        const data1 = await this.readExcelFile(file1);

        const data2 = await this.readExcelFile(file2);

        return {
            file1Data: data1,
            file2Data: data2
        };
    } catch (error) {
        console.error('Error al procesar los archivos:', error);
        throw new Error('Error al procesar los archivos: ' + error);
    }   
}

    async readExcelFile(fileName) {
        try {
            // Usamos fetch para obtener el archivo desde la carpeta public/data
            const response = await fetch(`/data/${encodeURIComponent(fileName)}`);
            
            // Verificamos si el archivo fue encontrado
            if (!response.ok) {
                throw new Error('No se pudo cargar el archivo.');
            }

            const arrayBuffer = await response.arrayBuffer(); // Leemos el archivo como ArrayBuffer
            const workbook = XLSX.read(arrayBuffer, { type: 'array' });

            const sheetName = workbook.SheetNames[0];  // Tomamos la primera hoja
            const sheet = workbook.Sheets[sheetName];

            // Convertimos la hoja a JSON
            const jsonData = XLSX.utils.sheet_to_json(sheet, {skipEmpty: true, raw: true });

            return jsonData;  // Devolvemos los datos como JSON
        } catch (error) {
            console.error('Error al leer el archivo Excel:', error);
            throw new Error('No se pudo leer el archivo Excel');
        }
    };

}