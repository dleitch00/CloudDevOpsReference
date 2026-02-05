
export interface ProductModel
{
  productCode: string;
  description: string;
  inDate: string;
  quantityOnHand: number;
  minimumQuantity: number;
  price: number;
  discount: number;
  vendorCode: number | null;
}
