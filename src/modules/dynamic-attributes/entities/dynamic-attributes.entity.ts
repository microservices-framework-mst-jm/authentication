import { AbstractEntity } from "src/common/entities/abstract.entity";
import { Column, Entity, OneToMany } from "typeorm";
import DynamicValue from "./dynamic-values.entity";

@Entity()
export default class DynamicAttribute extends AbstractEntity {
    @Column()
    name: string;

    @Column()
    type:string;

    @Column({default: false})
    isNullable: boolean;

    @Column({default: false})
    isUnique: boolean;

    @OneToMany(() => DynamicValue, (value) => value.attribute)
    values: DynamicValue[];
}  