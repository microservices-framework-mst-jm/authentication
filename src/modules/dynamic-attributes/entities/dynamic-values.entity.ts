import { Column, Entity, ManyToOne } from "typeorm";
import DynamicAttribute from "./dynamic-attributes.entity";
import User from "src/modules/users/entities/user.entity";
import { AbstractEntity } from "src/common/entities/abstract.entity";

@Entity()
export default class DynamicValue extends AbstractEntity {
    @Column({nullable: true})
    value?: string;

    @ManyToOne(() => DynamicAttribute, { onDelete: 'CASCADE' })
    attribute: DynamicAttribute;

    @ManyToOne(()=>User , { onDelete: 'CASCADE' })
    user: User;
}