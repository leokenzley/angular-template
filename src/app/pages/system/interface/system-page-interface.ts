import { StatusEnum } from "@/enumerations/status-enum";

export interface SystemPageInterface {
  id: number;
  name: string;
  clientId: string;
  status: StatusEnum;
}