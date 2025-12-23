import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { GetItemsDto } from './dto/get-items.dto';


@Injectable()
export class ItemsService {
constructor(@InjectDataSource() private dataSource: DataSource) {}


async getItems(dto: GetItemsDto) {
const limit = dto.limit ?? 50;
const offset = dto.offset ?? 0;


const rows = await this.dataSource.query(
'SELECT id, name, created_at FROM items ORDER BY id LIMIT $1 OFFSET $2',
[limit, offset],
);


return rows;
}
}