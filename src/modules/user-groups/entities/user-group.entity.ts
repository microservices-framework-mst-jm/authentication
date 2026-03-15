import { AbstractEntity } from "src/common/entities/abstract.entity";
import { Permission } from "src/modules/permissions/entities/permission.entity";
import Role from "src/modules/roles/entities/role.entity";
import User from "src/modules/users/entities/user.entity";
import { Column, Entity, ManyToMany } from "typeorm";

@Entity()
export default class UserGroup extends AbstractEntity {
    @Column()
    name: string;

    @Column({ nullable: true })
    description: string;    

    @ManyToMany(() => Role, (role) => role.userGroups)
    roles: Role[];

    @ManyToMany(() => User, (user) => user.userGroups)
    users: User[];

    @ManyToMany(() => Permission, (permission) => permission.userGroups)
    permissions: Permission[];
}   