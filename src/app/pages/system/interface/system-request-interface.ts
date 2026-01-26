import { StatusEnum } from "@/enumerations/status-enum";

export interface SystemRequestInterface {
    id: number | null;
    name: string;
    clientId: string;
    status: StatusEnum;
}