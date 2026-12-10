import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { CommunitiesModule } from './communities/communities.module';
import { WaterPointsModule } from './water-points/water-points.module';

@Module({
  imports: [PrismaModule, AuthModule, CommunitiesModule, WaterPointsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
