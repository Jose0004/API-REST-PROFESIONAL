import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? '127.0.0.1',
      port: parseInt(process.env.DB_PORT ?? '5432', 10),
      username: process.env.DB_USER ?? 'admin',
      password: process.env.DB_PASSWORD ?? 'admin123',
      database: process.env.DB_NAME ?? 'productosdb',
      autoLoadEntities: true,
      synchronize: true, // ⚠️ solo en desarrollo
      ssl: false,
    }),
    ProductModule,
  ],
})
export class AppModule {}
