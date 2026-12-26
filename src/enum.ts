export enum CustomerType {
  REGULAR = "REGULAR",
  GOLD = "GOLD",
  PLATINUM = "PLATINUM",
}
//kalau ga dikasih = "REGULAR" dll itu bakal diterjemahin pakai number
//jatuhnya kek array gitu, kalau urutannya diubah, angkanya keubah
//biar tetep stay ya didefinisiin selain angka
//biar kalau diubah2 ga crash

export type Customer = {
  id: number;
  name: string;
  type: CustomerType;
};
