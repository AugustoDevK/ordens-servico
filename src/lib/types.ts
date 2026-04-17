export type Severity = "Alta" | "Media" | "Baixa";

export type Status =
  | "Em_aberto"
  | "Em_andamento"
  | "Concluido";

export type TipoOcorrencia =
  | "Preventiva"
  | "Corretiva"
  | "Planejada";

export interface OrdemServico {
  id: string;
  machineName: string;
  machineCode: string;
  motivo: string;
  typeOfOccurrence: TipoOcorrencia;
  status: Status;
  severity: Severity;
  departamento: string;
  description: string;
  machineStopped: boolean;
  createdAt: Date;
  finishedAt?: Date;
}

export interface CreateOrdemInput {
  machineName: string;
  machineCode: string;
  motivo: string;
  typeOfOccurrence: TipoOcorrencia;
  status: Status;
  severity: Severity;
  departamento: string;
  description: string;
  machineStopped: boolean;
}