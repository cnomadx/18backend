import { Module } from '@nestjs/common';
import { ClientPreferencesController } from './client-preferences.controller';
import { ClientPreferencesService } from './client-preferences.service';

@Module({
  controllers: [ClientPreferencesController],
  providers: [ClientPreferencesService]
})
export class ClientPreferencesModule {}
