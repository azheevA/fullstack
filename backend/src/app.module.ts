import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ItemsModule } from './items/items.module';
import ormconfig from '../ormconfig';


@Module({
  imports: [TypeOrmModule.forRoot(ormconfig), ItemsModule],
})
export class AppModule {}