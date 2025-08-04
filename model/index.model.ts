import { Sequelize, DataTypes } from 'sequelize';

import { sequelize } from '../database.ts';

import { Email } from './email.model.ts';
import { SAFXTable } from './safxtable.model.ts';
import { SAFXColumn } from './safxcolumn.model.ts';
import { SourceConfig } from './sourceconfig.model.ts';
import { DSTable } from './dstable.model.ts';
import { DSColumn } from './dscolumn.model.ts';
import { Schedule } from './schedule.model.ts';
import { Criteria } from './criteria.model.ts';
import { ScheduleLog } from './schedulelog.model.ts';
import { ScheduleLogIntergrationError } from './schedulelogintergrationerror.model.ts';
import { Upload } from './upload.model.ts';


SAFXTable.hasMany(SAFXColumn);
SAFXColumn.belongsTo(SAFXTable);

/**/

DSTable.hasMany(DSColumn);
DSColumn.belongsTo(DSTable);

SAFXTable.belongsTo(DSTable);
SAFXColumn.belongsTo(DSColumn);

DSTable.belongsTo(SourceConfig);

/**/

Criteria.belongsTo(Schedule);
Schedule.hasMany(Criteria);

Criteria.belongsTo(SAFXColumn);

Schedule.belongsToMany(SAFXTable, { through: 'ScheduleSAFXTable'});
SAFXTable.belongsToMany(Schedule, { through: 'ScheduleSAFXTable'});

ScheduleLog.belongsTo(Schedule);

ScheduleLogIntergrationError.belongsTo(ScheduleLog);
ScheduleLog.hasMany(ScheduleLogIntergrationError);

await sequelize.sync();

//Populate
const sList = await SAFXTable.findAll();
if (sList.length == 0){

    const st = await SAFXTable.create({
        name: "SAFX001",
        description: "SAFX001 desc"
    });

    const sc = await SAFXColumn.create({
        name: "SAFXColumn 001",
        required: true,
        size: 10,
        type: 'VARCHAR',
    });

    await st.addSAFXColumn(sc);

    const st2 = await SAFXTable.create({
        name: "SAFX002",
        description: "SAFX002 desc"
    });

    const sc2 = await SAFXColumn.create({
        name: "SAFXColumn 002",
        required: true,
        size: 10,
        type: 'VARCHAR',
    });

    await st2.addSAFXColumn(sc2);

    const sco = await SourceConfig.create({
        dataSourceType: "Database",
        url: "jdbc:postgresql://localhost:5432/mfc_homologacao",
        username: "conam",
        password: "conam123",
        resourceNames: `mfc_codigo_atividade,mfc_codigo_natureza_despesa,mfc_codigo_natureza_receita,mfc_codigo_natureza_receita_movimentacao,mfc_codigo_natureza_receita_movimentacao_processo_execucao,mfc_comprovante_despesa,mfc_conciliacao,mfc_conta_compensacao,mfc_conta_compensacao_movimentacao`
    });


    const dt = await DSTable.create({
        name: "DSTable 001"
    });

    const dc = await DSColumn.create({
        name: "DSColumn 001",
        columnType: 'VARCHAR',
        size: 10
    });

    await dt.addDSColumn(dc);
    await dt.setSourceConfig(sco);

    const dt2 = await DSTable.create({
        name: "DSTable 002"
    });

    const dc2 = await DSColumn.create({
        name: "DSColumn 002",
        columnType: 'VARCHAR',
        size: 10
    });

    await dt2.addDSColumn(dc2);
    await dt2.setSourceConfig(sco);
    
    const schedule = await Schedule.create({
        name: "OUR Schedule",
        userName: "WE",
        status: "ACTIVE",
        days: "1",
        hours: "1"
    });

    const sl1 = await ScheduleLog.create({
        numLote: "1",
        executionDate: '2025-07-29T06:41:00.000Z',
        errorMessage: null,
        status: 'PROCESSING',
        integrationStatus: 'ENVIADO'
    });

    await sl1.setSchedule(schedule);

    const sl2 = await ScheduleLog.create({
        numLote: "1",
        executionDate: '2025-07-29T06:41:00.000Z',
        errorMessage: null,
        status: 'PROCESSING_ERROR',
        integrationStatus: 'ENVIADO'
    });

    await sl2.setSchedule(schedule);

    const sl3 = await ScheduleLog.create({
        numLote: "1",
        executionDate: '2025-07-29T06:41:00.000Z',
        errorMessage: null,
        status: 'SENT',
        integrationStatus: 'ENVIADO'
    });

    await sl3.setSchedule(schedule);

    const sl4 = await ScheduleLog.create({
        numLote: "1",
        executionDate: '2025-07-29T06:41:00.000Z',
        errorMessage: null,
        status: 'PROCESSED',
        integrationStatus: 'ENVIADO'
    });

    await sl4.setSchedule(schedule);

    const sl5 = await ScheduleLog.create({
        numLote: "1",
        executionDate: '2025-07-29T06:41:00.000Z',
        errorMessage: null,
        status: 'ERROR_TAXONE',
        integrationStatus: 'ENVIADO'
    });

    await sl5.setSchedule(schedule);
    
    const sle = await ScheduleLogIntergrationError.create({
        numeroReg: 1,
        codigoErro: '00001',
        descricaoErro: 'Campo deve ser numerico',
        nomeCampo: 'IDADE',
        chaveRegistro: 'Chave Erro',
    });
    
    sle.setScheduleLog(sl5);

    //select new br.com.jdo.taxone.mapper.domain.entity.ScheduleLogStatisticDomain(sl.status, count(sl.id)) from ScheduleLog sl group by sl.status
}
//End Populate

export { sequelize, Email, SAFXTable, SAFXColumn, DSTable, DSColumn, SourceConfig, Schedule, Criteria, Upload, ScheduleLog, ScheduleLogIntergrationError };


