import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreatePropertyTypeDto } from './dto/create-property-type.dto';

@Controller('property-types')
export class PropertyTypesController {
  @Get()
  findAll() {
    return { message: 'Property types retrieved.', data: [] };
  }

  @Post()
  create(@Body() dto: CreatePropertyTypeDto) {
    return { message: 'Property type created.', data: dto };
  }
}