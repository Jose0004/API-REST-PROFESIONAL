// src/product/product.service.ts
import { Injectable, ConflictException, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>, // <- clave
  ) {}

  async create(dto: CreateProductDto) {
    const exists = await this.productRepo.findOne({ where: { sku: dto.sku } });
    if (exists) throw new ConflictException('SKU ya existe');
    const product = this.productRepo.create(dto);
    return this.productRepo.save(product);
  }

  async findAll() { return this.productRepo.find(); }

  async findOne(id: number) {
    const product = await this.productRepo.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Producto no encontrado');
    return product;
  }

  async update(id: number, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    if (dto.stock !== undefined && dto.stock < 0) {
      throw new BadRequestException('El stock no puede ser negativo');
    }
    Object.assign(product, dto);
    return this.productRepo.save(product);
  }

  async remove(id: number) {
    const product = await this.findOne(id);
    if (product.stock > 0) {
      throw new BadRequestException('No se puede eliminar un producto con stock > 0');
    }
    return this.productRepo.remove(product);
  }
}
