import { AbstractEntity } from 'src/common/entities/abstract.entity';
import { Permission } from 'src/modules/permissions/entities/permission.entity';
import UserGroup from 'src/modules/user-groups/entities/user-group.entity';
import User from 'src/modules/users/entities/user.entity';
import { Column, Entity, ManyToMany } from 'typeorm';

@Entity()
export default class Role extends AbstractEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToMany(() => User, (user) => user.roles)
  users: User[];
  
  @ManyToMany(() => UserGroup, (userGroup) => userGroup.roles)
  userGroups: UserGroup[];

  @ManyToMany(()=>Permission, (permission) => permission.roles)
  permissions: Permission[];
  
}
