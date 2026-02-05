import {Column, Entity, PrimaryColumn} from "typeorm";

@Entity("CUSTOMER")
export class Customer
{
    @PrimaryColumn({ name: "CUS_CODE", type: "int", unsigned: true })
    customerCode!: number;

    @Column({ name: "CUS_LNAME", type: "varchar", length: 15 })
    lastName!: string;

    @Column({ name: "CUS_FNAME", type: "varchar", length: 15})
    firstName!: string;

    @Column({ name: "CUS_INITIAL", type: "char", nullable: true})
    initial: string | undefined;

    @Column({ name: "CUS_AREACODE", type: "char", length: 3})
    areaCode!: string;

    @Column({ name: "CUS_PHONE", type: "char", length: 8})
    phoneNumber!: string;

    @Column({ name: "CUS_BALANCE", type: "decimal", precision: 9, scale: 2})
    balance!: number;




}
