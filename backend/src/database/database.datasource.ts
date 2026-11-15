import {DataSource} from "typeorm";
import {AppointmentEntity} from "../appointments/entities/appointment.entity";
import {PatientEntity} from "../patient/entities/patient.entity";
import {ExaminationEntity} from "../examination/entities/examination.entity";

export default new DataSource({
    type: 'postgres',
    host: process.env['DATABASE_HOST'],
    port: +(process.env['DATABASE_PORT'] ?? 3306),
    username: process.env['DATABASE_USERNAME'],
    password: process.env['DATABASE_PASSWORD'],
    database: process.env['DATABASE'],
    entities: [AppointmentEntity, PatientEntity, ExaminationEntity],
});