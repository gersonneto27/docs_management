"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  useDroppable,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ChevronRight, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface Client {
  id: string;
  name: string;
  principalSocio: string;
  faturamento: string;
  isPessoaFisica?: boolean;
  isEndOfList?: boolean;
  stage: number;
}

interface ClientBoardProps {
  initialClients: Client[];
}

// Componente para item arrastável
function SortableClientItem({ client }: { client: Client }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: client.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "mb-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700",
        "hover:shadow-md transition-shadow duration-200 cursor-grab active:cursor-grabbing",
        isDragging ? "shadow-lg ring-2 ring-primary/20 opacity-50" : ""
      )}
    >
      {client.isPessoaFisica && (
        <div className="bg-gray-100 dark:bg-gray-700 px-3 py-1.5 text-xs text-gray-700 dark:text-gray-300 rounded-t-lg">
          Registrado como Pessoa Física
          {client.isEndOfList && (
            <span className="block text-xs text-gray-500">Fim da lista.</span>
          )}
        </div>
      )}

      <div className="p-2">
        <h3 className="font-medium text-gray-900 dark:text-white text-xs mb-1.5 line-clamp-2">
          {client.name}
        </h3>

        <div className="space-y-1 mb-2">
          <div className="text-xs">
            <span className="text-gray-500 dark:text-gray-400">
              Principal Sócio:{" "}
            </span>
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              {client.principalSocio}
            </span>
          </div>

          <div className="text-xs">
            <span className="text-gray-500 dark:text-gray-400">
              Faturamento:{" "}
            </span>
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              {client.faturamento}
            </span>
          </div>
        </div>

        <Link href={`/crm/clientes/${client.id}/processo`}>
          <button className="flex items-center text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            <span>Acompanhar processo</span>
            <ChevronRight className="h-4 w-4 ml-1" />
          </button>
        </Link>
      </div>
    </div>
  );
}

// Componente para coluna droppable
function DroppableColumn({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { isOver, setNodeRef } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(className, isOver ? "bg-gray-50 dark:bg-gray-700/50" : "")}
    >
      {children}
    </div>
  );
}

export default function ClientBoard({ initialClients }: ClientBoardProps) {
  const [clients, setClients] = useState<Client[]>(initialClients);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const steps = [
    { id: 1, name: "Apresentação ACI" },
    { id: 2, name: "Coleta de Documentos" },
    { id: 3, name: "Acompanhar processo" },
    { id: 4, name: "Emissão RT-ACI" },
    { id: 5, name: "Emissão TI" },
    { id: 6, name: "Emissão ITS" },
    { id: 7, name: "Contratação" },
  ];

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Se estamos movendo para uma coluna diferente
    if (overId !== activeId) {
      // Extrair o stage da ID do container (formato: "stage-1", "stage-2", etc.)
      const targetStage = overId.startsWith("stage-")
        ? parseInt(overId.split("-")[1])
        : parseInt(overId);

      setClients((prevClients: Client[]) => {
        const draggedClient = prevClients.find(
          (client: Client) => client.id === activeId
        );
        if (!draggedClient) return prevClients;

        return prevClients.map((client: Client) =>
          client.id === activeId ? { ...client, stage: targetStage } : client
        );
      });
    }
  };

  // Group clients by stage
  const clientsByStage = steps.reduce<Record<number, Client[]>>((acc, step) => {
    acc[step.id] = clients.filter((client: Client) => client.stage === step.id);
    return acc;
  }, {});

  return (
    <div className="p-3">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
        Lista de Clientes
      </h1>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="flex overflow-x-auto pb-2 space-x-3 min-h-[calc(100vh-140px)]">
          {steps.map((step) => (
            <div key={step.id} className="flex-shrink-0 w-72">
              <div className="bg-white dark:bg-gray-800 rounded-t-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-center justify-between p-2 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium">
                      {step.id}
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {step.name}
                    </span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 rounded-full p-0"
                        >
                          <HelpCircle className="h-4 w-4 text-gray-400" />
                          <span className="sr-only">Ajuda</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Informações sobre {step.name}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                {/* Zona de drop para esta coluna */}
                <DroppableColumn
                  id={`stage-${step.id}`}
                  className="min-h-[300px] max-h-[calc(100vh-180px)] overflow-y-auto p-2 transition-colors"
                >
                  <SortableContext
                    items={
                      clientsByStage[step.id]?.map((client) => client.id) || []
                    }
                    strategy={verticalListSortingStrategy}
                  >
                    {clientsByStage[step.id]?.map((client) => (
                      <SortableClientItem key={client.id} client={client} />
                    ))}
                  </SortableContext>
                </DroppableColumn>
              </div>
            </div>
          ))}
        </div>
      </DndContext>
    </div>
  );
}
