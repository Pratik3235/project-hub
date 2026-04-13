import { Injectable } from '@nestjs/common';
import * as Entities from 'src/shared/assets/entities';

@Injectable()
export class OrmService {
  constructor() {}
  static getAllEntitys(): any {
    return Object.fromEntries(Object.entries(Entities));
  }
}
