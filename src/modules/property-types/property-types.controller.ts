import { Controller, Get } from '@nestjs/common';

@Controller('property-types')
export class PropertyTypesController {
  @Get()
  findAll() {
    return { success: true, message: 'Property types retrieved.', data: [] };
  }
}