// src/product/product.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './product.entity';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Product])], // <- clave
  controllers: [ProductController],
  providers: [ProductService],
  exports: [ProductService], // opcional, útil si otros módulos lo usan
})
export class ProductModule {}
