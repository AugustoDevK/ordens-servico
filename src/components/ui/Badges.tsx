import clsx from "clsx";
import { TipoOcorrencia, Status, Severity } from "@/lib/types";

export function BadgeTipo({ tipo }: { tipo: TipoOcorrencia }) {
  const styles: Record<TipoOcorrencia, string> = {
    Preventiva: "bg-amber-100 text-amber-800 border border-amber-200",
    Corretiva: "bg-red-100 text-red-700 border border-red-200",
    Planejada: "bg-gray-100 text-gray-600 border border-gray-200",
  };
  return (
    <span className={clsx("inline-block px-2 py-0.5 rounded text-[11px] font-medium", styles[tipo])}>
      {tipo}
    </span>
  );
}

export function BadgeStatus({ status }: { status: Status }) {
  const styles: Record<Status, string> = {
    "Concluido": "bg-green-100 text-green-700 border border-green-200",
    "Em_aberto": "bg-blue-100 text-blue-700 border border-blue-200",
    "Em_andamento": "bg-orange-100 text-orange-700 border border-orange-200",
  };
  return (
    <span className={clsx("inline-block px-2 py-0.5 rounded text-[11px] font-medium", styles[status])}>
      {status}
    </span>
  );
}

export function BadgeSeverity({ severity }: { severity: Severity }) {
  const styles: Record<Severity, string> = {
    Alta: "bg-red-100 text-red-700",
    Media: "bg-yellow-100 text-yellow-700",
    Baixa: "bg-green-100 text-green-700",
  };
  return (
    <span className={clsx("inline-block px-2 py-0.5 rounded text-[11px] font-medium", styles[severity])}>
      {severity}
    </span>
  );
}
