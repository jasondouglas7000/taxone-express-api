import XLSX from 'xlsx';

function parseXls(fileName: string){
    const workbook = XLSX.readFile(fileName);
    const sheetName = workbook.SheetNames[4];
    console.log("sheetName:" + sheetName);
    const sheet = workbook.Sheets[sheetName];
    const dados = XLSX.utils.sheet_to_json(sheet);

    let safxTables = [];
    let safxTable = {fields : []};
    let safxColumns = [];

    for (let x=3; x < dados.length; x++){
        let registro = dados[x];
        
        let tableName = registro['__EMPTY'];
        let columnName = registro['__EMPTY_4'];
        let required = registro['__EMPTY_1'];
        let type = registro['__EMPTY_7'];
        let size = registro['__EMPTY_6'];
        
        if (safxTable.tableName != null && safxTable.tableName != tableName){
            safxTables.push(safxTable);
            safxTable = {
                tableName : tableName, 
                fields: []
            };
        }
        safxTable.tableName = tableName;
        
        let safxColumn = {
            columnName: columnName,
            required: required != null,
            type: type,
            size: size
        };
        safxTable.fields.push(safxColumn);
    }
    console.log("safxTables.length:" + safxTables.length);

    for (let x=0; x < safxTables.length; x++){
        let safxTable = safxTables[x];
        for (let y=0; y < safxTable.fields.length; y++){
            let safxColumn = safxTable.fields[y];
            //console.log("tableName:" + safxTable.tableName + " - safxColumn.columnName:" + safxColumn.columnName + " - required:" + safxColumn.required + " - type:" + safxColumn.type + " - size:" + safxColumn.size);
        }
    }    
    return safxTables;
}

export { parseXls };