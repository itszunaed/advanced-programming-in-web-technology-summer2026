import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import {
  Repository,
  ILike,
} from 'typeorm';

import { Products } from './entities/products.entity';

import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PartialUpdateProductDto } from './dto/partial-update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepo: Repository<Products>,
  ) {}


  async create(dto: CreateProductDto) {
  const product = this.productsRepo.create(dto);

  await this.productsRepo.save(product);

  return {
    message: 'Product created successfully',
    data: product,
  };
}



async findAll() {
  const products = await this.productsRepo.find({
    order: {
      createdAt: 'DESC',
    },
  });

  return {
    message: 'Products fetched successfully',
    count: products.length,
    data: products,
  };
}



async findOne(id: number) {
  const product = await this.productsRepo.findOne({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException(
      `Product with id ${id} not found`,
    );
  }

  return {
    message: 'Product fetched successfully',
    data: product,
  };
}



async findByCategory(category: string) {
  const products = await this.productsRepo.find({
    where: {
      category,
    },
  });

  return {
    message: 'Category products fetched',
    count: products.length,
    data: products,
  };
}



async search(keyword: string) {
  const products = await this.productsRepo.find({
    where: {
      name: ILike(`%${keyword}%`),
    },
  });

  return {
    message: 'Search completed',
    count: products.length,
    data: products,
  };
}


async update(id: number, dto: PartialUpdateProductDto) {
  const product = await this.productsRepo.findOne({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException(
      `Product with id ${id} not found`,
    );
  }

  Object.assign(product, dto);

  await this.productsRepo.save(product);

  return {
    message: 'Product updated successfully',
    data: product,
  };
}



async replace(id: number, dto: UpdateProductDto) {
  const product = await this.productsRepo.findOne({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException(
      `Product with id ${id} not found`,
    );
  }

  Object.assign(product, dto);

  await this.productsRepo.save(product);

  return {
    message: 'Product replaced successfully',
    data: product,
  };
}



async toggleActive(id: number) {
  const product = await this.productsRepo.findOne({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException(
      `Product with id ${id} not found`,
    );
  }

  product.isActive = !product.isActive;

  await this.productsRepo.save(product);

  return {
    message: 'Product status changed successfully',
    isActive: product.isActive,
    data: product,
  };
}



async remove(id: number) {
  const product = await this.productsRepo.findOne({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException(
      `Product with id ${id} not found`,
    );
  }

  await this.productsRepo.remove(product);

  return {
    message: 'Product deleted successfully',
    deletedId: id,
  };
}
