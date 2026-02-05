import {Column, Entity, PrimaryColumn} from "typeorm";

@Entity("PRODUCT")
export class Product
{
    @PrimaryColumn({ name: "P_CODE", type: "varchar", length: 10 })
    productCode!: string;

    @Column({ name: "P_DESCRIPT", type: "varchar", length: 64 })
    description!: string;

    @Column({ name: "P_INDATE", type: "date"})
    inDate!: Date;

    @Column({ name: "P_QOH", type: "int"})
    quantityOnHand!: number;

    @Column({ name: "P_MIN", type: "int"})
    minimumQuantity!: number;

    @Column({ name: "P_PRICE", type: "decimal", precision: 8, scale: 2})
    price!: number;


    @Column({ name: "P_DISCOUNT", type: "decimal", precision: 5, scale: 2})
    discount!: number;

    @Column({ name: "V_CODE", type: "int", unsigned: true, nullable: true })
    vendorCode!: number | null;



}
