import { Controller, Get, Query, UsePipes } from '@nestjs/common';
import { ItemsService } from './items.service';
import { GetItemsDto } from './dto/get-items.dto';
import { ValidationPipe } from '../common/validation.pipe';


@Controller('items')
export class ItemsController {
constructor(private readonly itemsService: ItemsService) {}


@Get()
@UsePipes(new ValidationPipe())
async findAll(@Query() query: GetItemsDto) {
return this.itemsService.getItems(query);
}
}