import { Module } from '@nestjs/common';
import { AppointmentsModule } from './appointments';
import { ExaminationModule } from './examination';
import { PatientModule } from './patient';
import {AuthModule} from "./auth";
import {HealthModule} from "./health";
import {DatabaseModule} from "./database/database.module";
import {ConfigModule} from "@nestjs/config";


@Module({
  imports: [
    // Loads the .env file and makes ConfigService available in every module
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.env', '../.env'] }),
    //
    DatabaseModule,
    HealthModule,
    AuthModule,
    AppointmentsModule,
    ExaminationModule,
    PatientModule]
})
export class AppModule {}
