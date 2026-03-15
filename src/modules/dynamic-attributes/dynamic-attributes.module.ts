import { Module } from '@nestjs/common';
import { DynamicAttributesController } from './dynamic-attributes.controller';
import { DynamicAttributesService } from './dynamic-attributes.service';
import DynamicValue from './entities/dynamic-values.entity';
import DynamicAttribute from './entities/dynamic-attributes.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([DynamicAttribute, DynamicValue])],
  controllers: [DynamicAttributesController],
  providers: [DynamicAttributesService],
})
export class DynamicAttributesModule {}
