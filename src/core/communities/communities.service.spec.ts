import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('creates a community with the required fields', () => {
    const created = service.create({
      name: 'Book Club',
      description: 'Readers together',
      type: 'interest',
    });

    expect(created).toMatchObject({
      name: 'Book Club',
      description: 'Readers together',
      type: 'interest',
    });
    expect(created.id).toBeTruthy();
    expect(Number.isNaN(Date.parse(created.createdAt))).toBe(false);
  });

  it('returns all communities and filters names case-insensitively', () => {
    service.create({ name: 'Book Club', description: 'Readers', type: 'interest' });
    service.create({ name: 'Sports Club', description: 'Players', type: 'public' });

    expect(service.findAll()).toHaveLength(2);
    expect(service.findAll('BOOK')).toHaveLength(1);
    expect(service.findAll('missing')).toHaveLength(0);
  });

  it('finds a community by id', () => {
    const created = service.create({ name: 'Gardeners', description: 'Grow', type: 'public' });
    expect(service.findOne(created.id)).toEqual(created);
  });

  it('throws NotFoundException for an unknown id', () => {
    expect(() => service.findOne('unknown')).toThrow(NotFoundException);
  });
});
