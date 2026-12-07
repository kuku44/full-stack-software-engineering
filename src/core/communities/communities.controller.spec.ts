import { NotFoundException } from '@nestjs/common';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(() => {
    controller = new CommunitiesController(new CommunitiesService());
  });

  it('exposes list, name search, create and get-by-id operations', () => {
    const created = controller.create({
      name: 'Music Circle',
      description: 'A place for musicians',
      type: 'interest',
    });

    expect(controller.findAll()).toContainEqual(created);
    expect(controller.findAll('music')).toContainEqual(created);
    expect(controller.findOne(created.id)).toEqual(created);
  });

  it('propagates a not-found response for an unknown id', () => {
    expect(() => controller.findOne('missing')).toThrow(NotFoundException);
  });
});
