"use client";

import { useState, useMemo, useCallback } from "react";
import { Plus, Search, Printer, ExternalLink, Pencil, Trash2, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { OrdemServico, TipoOcorrencia, Status, CreateOrdemInput } from "@/lib/types";
import { BadgeTipo, BadgeStatus } from "@/components/ui/Badges";
import { ToastContainer } from "@/components/ui/Toast";
import NovaOrdemModal from "@/components/NovaOrdemModal";
import { useQuery, useMutation } from "@apollo/client";
import { gql } from "@apollo/client";

type ToastItem = { id: string; message: string; type: "success" | "error" };

function fmt(d: Date) {
  return format(d, "dd/MM/yyyy, HH:mm", { locale: ptBR });
}

const GET_LAST_INCIDENTS = gql`
  query {
    lastIncidents(limit: 5) {
      id
      machineName
      machineCode
      motivo
      description
      typeOfOccurrence
      severity
      status
      departamento
      createdAt
      finishedAt
    }
  }
`;


export default function OrdensDeServico() {
  const { data, loading, refetch } = useQuery(GET_LAST_INCIDENTS);
  const [search, setSearch] = useState("");
  const [tipoFilter, setTipoFilter] = useState<TipoOcorrencia | "">("");
  const [statusFilter, setStatusFilter] = useState<Status | "">("");
  const [showModal, setShowModal] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((message: string, type: "success" | "error") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const ordens: OrdemServico[] = (data?.lastIncidents || []).map((item: any) => ({
  ...item,
  createdAt: new Date(item.createdAt),
  finishedAt: item.finishedAt ? new Date(item.finishedAt) : undefined,
}));

  

  const filtered = useMemo(() => {
  return ordens.filter((o) => {
    if (tipoFilter && o.typeOfOccurrence !== tipoFilter) return false;
    if (statusFilter && o.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !o.machineName.toLowerCase().includes(q) &&
        !o.motivo.toLowerCase().includes(q) &&
        !o.machineCode.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });
}, [ordens, tipoFilter, statusFilter, search]);

  async function handleCreate(data: CreateOrdemInput) {
  try {
    await fetch("/api/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          mutation ($input: CreateIncidentInput!) {
            createIncident(input: $input) { id }
          }
        `,
        variables: {
          input: data,
        },
      }),
    });

    setShowModal(false);
    addToast("Ordem de serviço criada com sucesso!", "success");

    refetch();
  } catch (err) {
    addToast("Erro ao criar ordem", "error");
  }
}

  async function handleDelete(id: string) {
  try {
    await fetch("/api/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          mutation ($id: String!) {
            deleteIncident(id: $id)
          }
        `,
        variables: { id },
      }),
    });

    addToast("Ordem removida.", "error");
    refetch();
  } catch {
    addToast("Erro ao remover.", "error");
  }
}

  const tipoButtons: TipoOcorrencia[] = ["Preventiva", "Corretiva", "Planejada"];


  return (
    <div className="flex-1 px-8 py-7 overflow-y-auto min-w-0">
      {/* Breadcrumb */}
      <p className="text-[11px] text-gray-400 mb-1">
        Painel{" "}
        <span className="mx-1 text-gray-300">›</span>
        Mecânica{" "}
        <span className="mx-1 text-gray-300">›</span>
        <span className="text-gray-500">Ordem de Serviço</span>
      </p>

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[22px] font-semibold text-gray-900">Ordens de Serviço</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#3d1f0a] text-white text-sm font-medium rounded-lg hover:bg-[#5a2e10] transition-colors"
        >
          <Plus size={14} />
          Nova Ordem de Serviço
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-5 flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por equipamento, código ou motivo..."
            className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#3d1f0a] focus:border-[#3d1f0a] focus:bg-white transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {tipoButtons.map((tipo) => (
            <button
              key={tipo}
              onClick={() => setTipoFilter(tipoFilter === tipo ? "" : tipo)}
              className={`px-3 py-1.5 text-xs rounded-lg border font-medium transition-colors ${
                tipoFilter === tipo
                  ? "bg-[#3d1f0a] text-white border-[#3d1f0a]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {tipo}
            </button>
          ))}
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Status | "")}
            className="appearance-none pl-3 pr-8 py-1.5 text-xs border border-gray-200 rounded-lg bg-white text-gray-600 hover:border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#3d1f0a] cursor-pointer"
          >
            <option value="">Status</option>
            <option value="Concluido">Concluído</option>
            <option value="Em_aberto">Em aberto</option>
            <option value="Em_andamento">Em andamento</option>
          </select>
          <ChevronDown size={11} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-gray-100">
          <p className="text-sm font-medium text-gray-800">
            Lista de Ordens de Serviço{" "}
            <span className="text-gray-400 font-normal">({filtered.length})</span>
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Equipamento</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Tipo</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Status</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Motivo</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Início da Ocorrência</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Fim da Ocorrência</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Departamento</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">Ações</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
  <tr>
    <td colSpan={8} className="text-center py-12 text-gray-400 text-sm">
      Carregando ordens...
    </td>
  </tr>
) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-gray-400 text-sm">
                    Nenhuma ordem encontrada.
                  </td> 
                </tr>
              ) : (
                filtered.map((o, i) => (
                  <tr
                    key={o.id}
                    className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${
                      i === filtered.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800 text-xs leading-tight">{o.machineName}</p>
                      <p className="text-gray-400 text-[11px]">{o.machineCode}</p>
                    </td>
                    <td className="px-4 py-3">
                      <BadgeTipo tipo={o.typeOfOccurrence} />
                    </td>
                    <td className="px-4 py-3">
                      <BadgeStatus status={o.status} />
                    </td>
                    <td className="px-4 py-3 max-w-[160px]">
                      <p className="text-xs text-gray-700 truncate" title={o.motivo}>
                        {o.motivo}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">
                      {fmt(o.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">
                      {o.finishedAt ? fmt(o.finishedAt) : "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">{o.departamento}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          title="Imprimir"
                          className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                        >
                          <Printer size={11} />
                        </button>
                        <button
                          title="Ver detalhes"
                          className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                        >
                          <ExternalLink size={11} />
                        </button>
                        <button
                          title="Editar"
                          className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                        >
                          <Pencil size={11} />
                        </button>
                        <button
                          title="Excluir"
                          onClick={() => handleDelete(o.id)}
                          className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <NovaOrdemModal onClose={() => setShowModal(false)} onSubmit={handleCreate} />
      )}

      {/* Toasts */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
