"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { CreateOrdemInput, TipoOcorrencia, Status, Severity } from "@/lib/types";
import clsx from "clsx";

interface Props {
  onClose: () => void;
  onSubmit: (data: CreateOrdemInput) => void;
}

const MACHINES = [
  { name: "Maromba", code: "12", depto: "Produção" },
  { name: "Enchedeira Volvo", code: "L60", depto: "Maquinário Pesado" },
  { name: "Gerador", code: "G1", depto: "Produção" },
  { name: "Enchedeira Case 721", code: "721", depto: "Maquinário Pesado" },
  { name: "Esteira S", code: "8", depto: "Produção" },
  { name: "Caminhão Volvo VM-330/2", code: "VM330-2", depto: "Maquinário Pesado" },
  { name: "Corrente de rebarba", code: "21", depto: "Produção" },
  { name: "Prensa Hidráulica", code: "PH1", depto: "Produção" },
  { name: "Caminhão VW", code: "VW31", depto: "Maquinário Pesado" },
];

interface FormState {
  machineKey: string;
  motivo: string;
  typeOfOccurrence: TipoOcorrencia | "";
  machineStopped: boolean;
  description: string;
  severity: Severity | "";
  status: Status;
}

interface Errors {
  machineKey?: string;
  motivo?: string;
  typeOfOccurrence?: string;
  description?: string;
  severity?: string;
}

export default function NovaOrdemModal({ onClose, onSubmit }: Props) {
  const [form, setForm] = useState<FormState>({
    machineKey: "",
    motivo: "",
    typeOfOccurrence: "",
    machineStopped: false,
    description: "",
    severity: "",
    status: "Em_aberto",
  });
  const [errors, setErrors] = useState<Errors>({});

  function validate(): boolean {
    const e: Errors = {};
    if (!form.machineKey) e.machineKey = "Selecione uma máquina";
    if (!form.motivo.trim()) e.motivo = "Informe o motivo";
    if (!form.typeOfOccurrence) e.typeOfOccurrence = "Selecione o tipo";
    if (!form.description.trim()) e.description = "Descreva o serviço";
    if (!form.severity) e.severity = "Selecione a severidade";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    const machine = MACHINES.find((m) => `${m.name}-${m.code}` === form.machineKey)!;
    onSubmit({
      machineName: machine.name,
      machineCode: machine.code,
      motivo: form.motivo,
      typeOfOccurrence: form.typeOfOccurrence as TipoOcorrencia,
      machineStopped: form.machineStopped,
      description: form.description,
      severity: form.severity as Severity,
      status: form.status,
      departamento: machine.depto,
    });
  }

  const inputCls = (err?: string) =>
    clsx(
      "w-full px-3 py-2 text-sm border rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-[#3d1f0a] focus:border-[#3d1f0a] transition-colors",
      err ? "border-red-400 bg-red-50" : "border-gray-200 hover:border-gray-300"
    );

  return (
    <div
      className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4 backdrop-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl border border-gray-200 shadow-xl w-full max-w-[560px] modal-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-5">
          <h2 className="text-lg font-semibold text-gray-900">Nova Ordem de Serviço</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-md border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="px-6 pb-6 space-y-4">
          {/* Máquina + Motivo */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Máquina <span className="text-red-500">*</span>
              </label>
              <select
                className={inputCls(errors.machineKey)}
                value={form.machineKey}
                onChange={(e) => setForm({ ...form, machineKey: e.target.value })}
              >
                <option value="">Selecione a máquina</option>
                {MACHINES.map((m) => (
                  <option key={`${m.name}-${m.code}`} value={`${m.name}-${m.code}`}>
                    {m.name} ({m.code})
                  </option>
                ))}
              </select>
              {errors.machineKey && (
                <p className="text-red-500 text-[11px] mt-1">{errors.machineKey}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Motivo <span className="text-red-500">*</span>
              </label>
              <input
                className={inputCls(errors.motivo)}
                placeholder="Digite o motivo da ordem de serviço"
                value={form.motivo}
                onChange={(e) => setForm({ ...form, motivo: e.target.value })}
              />
              {errors.motivo && (
                <p className="text-red-500 text-[11px] mt-1">{errors.motivo}</p>
              )}
            </div>
          </div>

          {/* Tipo de Serviço + Checkbox */}
          <div className="grid grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Tipo de Serviço <span className="text-red-500">*</span>
              </label>
              <select
                className={inputCls(errors.typeOfOccurrence)}
                value={form.typeOfOccurrence}
                onChange={(e) =>
                  setForm({ ...form, typeOfOccurrence: e.target.value as TipoOcorrencia })
                }
              >
                <option value="">Selecione o tipo de serviço</option>
                <option value="Preventiva">Preventiva</option>
                <option value="Corretiva">Corretiva</option>
                <option value="Planejada">Planejada</option>
              </select>
              {errors.typeOfOccurrence && (
                <p className="text-red-500 text-[11px] mt-1">{errors.typeOfOccurrence}</p>
              )}
            </div>
            <div className="pb-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.machineStopped}
                  onChange={(e) => setForm({ ...form, machineStopped: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 accent-[#3d1f0a]"
                />
                <span className="text-sm text-gray-700">Máquina foi parada?</span>
              </label>
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Descrição do Serviço <span className="text-red-500">*</span>
            </label>
            <textarea
              className={clsx(inputCls(errors.description), "min-h-[90px] resize-y")}
              placeholder="Descreva detalhadamente o serviço a ser realizado"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            {errors.description && (
              <p className="text-red-500 text-[11px] mt-1">{errors.description}</p>
            )}
          </div>

          {/* Severidade + Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Severidade <span className="text-red-500">*</span>
              </label>
              <select
                className={inputCls(errors.severity)}
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value as Severity })}
              >
                <option value="">Selecione a severidade</option>
                <option value="Alta">Alta</option>
                <option value="Media">Média</option>
                <option value="Baixa">Baixa</option>
              </select>
              {errors.severity && (
                <p className="text-red-500 text-[11px] mt-1">{errors.severity}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Status
              </label>
              <select
                className={inputCls()}
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as Status })}
              >
                <option value="Em_aberto">Em aberto</option>
                <option value="Em_andamento">Em andamento</option>
                <option value="Concluido">Concluído</option>
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 text-sm bg-[#3d1f0a] text-white rounded-lg font-medium hover:bg-[#5a2e10] transition-colors"
            >
              Criar Ordem de Serviço
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
