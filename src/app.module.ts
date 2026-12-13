import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { PropertyTypesModule } from './modules/property-types/property-types.module';
import { LocationsModule } from './modules/locations/locations.module';
import { PropertyImagesModule } from './modules/property-images/property-images.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { InquiriesModule } from './modules/inquiries/inquiries.module';
import { ViewingsModule } from './modules/viewings/viewings.module';
import { ClientPreferencesModule } from './modules/client-preferences/client-preferences.module';
import { PreferenceMatchesModule } from './modules/preference-matches/preference-matches.module';
import { TransactionsModule } from './modules/transactions/transactions.module';
import { CommissionsModule } from './modules/commissions/commissions.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    PropertiesModule,
    PropertyTypesModule,
    LocationsModule,
    PropertyImagesModule,
    FavoritesModule,
    InquiriesModule,
    ViewingsModule,
    ClientPreferencesModule,
    PreferenceMatchesModule,
    TransactionsModule,
    CommissionsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}