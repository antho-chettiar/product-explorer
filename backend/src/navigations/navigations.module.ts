import { Module } from '@nestjs/common';
import { NavigationsController } from './navigations.controller';

@Module({
  controllers: [NavigationsController],
})
export class NavigationsModule {}
