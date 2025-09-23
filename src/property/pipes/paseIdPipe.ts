import { ArgumentMetadata, PipeTransform } from "@nestjs/common";


export class ParseIdPipe implements PipeTransform<string, number> {
    transform(value: string, metadata: ArgumentMetadata): number {
        const val = parseInt(value, 10);
        if (isNaN(val)) {
            throw new Error('Validation failed');
        }
        if(val <= 0) { 
            throw new Error('ID must be a positive integer');
        }
        return val;
    }

}