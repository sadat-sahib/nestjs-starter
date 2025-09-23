import { Body, Controller, Get, Headers, Param, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreatePropertyDto } from './dto/createProperty.dto';
import { ZodValidationPipe } from './pipes/zodValidationPipe';
import { createPropertyZodDto } from './dto/createPropertyZod.dto';
import { ParseIdPipe } from './pipes/paseIdPipe';

@Controller('property')
export class PropertyController {
    @Get() 
    getAllProperties() {
        return "List of all properties";
    }

    @Get(':id')
    getPropertyById(@Param('id') id: string) {
        return `Property details by ${id}`;
    }

    @Post() 
    // @UsePipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
    @UsePipes(new ZodValidationPipe(createPropertyZodDto))
    createProperty(@Body() body: CreatePropertyDto) {
        return body;
    }

    @Patch(':id')

    updeteProperty(@Param('id', ParseIdPipe) id,
     @Body() body:CreatePropertyDto,
    @Headers() headers) {
        return headers;
    }
}
