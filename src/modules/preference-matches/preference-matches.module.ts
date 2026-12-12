import { Module } from '@nestjs/common';
import { PreferenceMatchesController } from './preference-matches.controller';
import { PreferenceMatchesService } from './preference-matches.service';

@Module({
  controllers: [PreferenceMatchesController],
  providers: [PreferenceMatchesService]
})
export class PreferenceMatchesModule {}
