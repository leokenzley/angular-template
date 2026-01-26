import { StatusEnum } from "@/enumerations/status-enum";

export interface SystemResponseInterface {
  id: number;
  name: string;
  description: string;
  status: StatusEnum;
  clientId: string;
}