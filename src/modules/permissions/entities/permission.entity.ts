import { AbstractEntity } from 'src/common/entities/abstract.entity';
import Role from 'src/modules/roles/entities/role.entity';
import UserGroup from 'src/modules/user-groups/entities/user-group.entity';
import User from 'src/modules/users/entities/user.entity';
import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Permission extends AbstractEntity {
    @Column()
    name: string;

    @Column()
    service: string;

    @ManyToMany(() => User, (user) => user.permissions)
    users: User[];
    
    @ManyToMany(() => Role, (role) => role.permissions)
    roles: Role[];

    @ManyToMany(() => UserGroup, (userGroup) => userGroup.permissions)
    userGroups: UserGroup[];
}
