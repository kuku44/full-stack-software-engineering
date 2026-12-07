import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Community } from './community.type';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  private readonly communities = new Map<string, Community>();

  findAll(name?: string): Community[] {
    const all = [...this.communities.values()];
    if (!name?.trim()) return all;

    const search = name.trim().toLocaleLowerCase();
    return all.filter((community) =>
      community.name.toLocaleLowerCase().includes(search),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.get(id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" was not found`);
    }
    return community;
  }

  create(input: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: input.name.trim(),
      description: input.description.trim(),
      type: input.type.trim(),
      createdAt: new Date().toISOString(),
    };
    this.communities.set(community.id, community);
    return community;
  }
}
