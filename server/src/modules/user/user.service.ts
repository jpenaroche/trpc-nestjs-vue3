import { faker } from '@faker-js/faker';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  findById(id: number) {
    return {
      id,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      avatar: faker.image.avatar(),
      bio: faker.person.bio(),
      jobTitle: faker.person.jobTitle(),
      company: faker.company.name(),
      phone: faker.phone.number(),
      website: faker.internet.url(),
    };
  }

  create(name: string) {
    return {
      id: Math.floor(Math.random() * 1000),
      name,
      email: faker.internet.email({ firstName: name.split(' ')[0] }),
      avatar: faker.image.avatar(),
      bio: faker.person.bio(),
      jobTitle: faker.person.jobTitle(),
      company: faker.company.name(),
    };
  }
}
