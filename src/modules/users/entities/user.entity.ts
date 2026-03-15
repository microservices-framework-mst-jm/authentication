import { AbstractEntity } from 'src/common/entities/abstract.entity';
import DynamicValue from 'src/modules/dynamic-attributes/entities/dynamic-values.entity';
import { Permission } from 'src/modules/permissions/entities/permission.entity';
import Role from 'src/modules/roles/entities/role.entity';
import UserGroup from 'src/modules/user-groups/entities/user-group.entity';
import { Column, Entity, ManyToMany, OneToMany } from 'typeorm';

@Entity()
export default class User extends AbstractEntity {
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  userName?: string;

  @Column({ nullable: true })
  email?: string;

  @OneToMany(() => DynamicValue, (dynamicValue) => dynamicValue.user)
  dynamicValues: DynamicValue[];

  @ManyToMany(() => Role, (role) => role.users)
  roles: Role[];

  @ManyToMany(() => Permission, (permission) => permission.users)
  permissions: Permission[];

  @ManyToMany(() => UserGroup, (userGroup) => userGroup.users)
  userGroups: UserGroup[];
}
