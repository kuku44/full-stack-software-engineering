import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

export type CommunityType = 'estate' | 'school' | 'cooperative' | 'other';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;

    const term = search.toLowerCase();

    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);

    if (!community) {
      throw new NotFoundException(`Community ${id} not found`);
    }

    return community;
  }

  create(input: {
    name: string;
    description: string;
    type: CommunityType;
  }): Community {
    const community: Community = {
      id: randomUUID(),
      createdAt: new Date(),
      ...input,
    };

    this.communities.push(community);

    return community;
  }
}
