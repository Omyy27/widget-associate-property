import { useState } from "react";
import { SearchSolicitud } from "./components/SearchSolicitud";
import { SolicitudInfo } from "./components/SolicitudInfo";
import { PredioManager } from "./components/PredioManager";
import { Card } from "./components/ui/card";
import { Alert, AlertDescription } from "./components/ui/alert";
import { AlertCircle, Info } from "lucide-react";

// Tipos de datos mock
export interface Solicitud {
  id: string;
  numeroSolicitud: string;
  estado:
    | "Pendiente"
    | "En Proceso"
    | "Revisión"
    | "Aprobada"
    | "Ejecutada"
    | "Rechazada";
  fechaCreacion: string;
  solicitante: string;
  tipoSolicitud: string;
  canalRadicacion: "Normal" | "Oficio" | "Correo" | "Llamada" | "Ventanilla";
}

export interface Predio {
  id: string;
  codigoPredio: string;
  direccion: string;
  propietario: string[];
  estado: "Activo" | "Inactivo";
  tieneSolicitudActiva: boolean;
  solicitudAsociada?: string;
  tipoRelacion?: "Directa" | "Colindante";
}

export default function App() {
  const [solicitudSeleccionada, setSolicitudSeleccionada] =
    useState<Solicitud | null>(null);

  return (
    <div className="min-h-screen max-h-full bg-gray-50 p-6">
      <div className="max-w-[1920px] mx-auto space-y-6">
        {/* Layout de dos columnas */}
        <div className="row">
          {/* Columna Izquierda - Búsqueda e Información de Solicitud */}
          <div className="col-3 space-y-4">
            <SearchSolicitud onSolicitudSelect={setSolicitudSeleccionada} />

            {/* Avisos y Exoneración de Responsabilidad */}
            <div className="space-y-3 flex flex-col gap-4">
              <Alert className="border-l-4 border-l-blue-500 bg-blue-50">
                <Info className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-900">
                  <span className="font-semibold">Instrucciones de uso:</span> Verifique que todos los datos de la solicitud sean correctos antes de procesar. Cualquier error en la información puede afectar el resultado final.
                </AlertDescription>
              </Alert>

              <Alert className="border-l-4 border-l-amber-500 bg-amber-50">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-900">
                  <span className="font-semibold">Validación de datos:</span> Es responsabilidad del usuario asegurar la integridad y precisión de los datos ingresados en el sistema.
                </AlertDescription>
              </Alert>
            </div>
          </div>

          {/* Columna Derecha - Gestión de Predios */}
          <div className="col-9 flex flex-col gap-4">
            {solicitudSeleccionada ? (
              <SolicitudInfo solicitud={solicitudSeleccionada} />
            ) : (
              <Card className="p-12 text-center bg-white border-dashed border-2 border-gray-300">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-gray-900">
                      Busca una solicitud para comenzar
                    </h3>
                    <p className="text-gray-500 mt-1">
                      Ingresa el número de solicitud o NPBPN para ver sus
                      detalles y gestionar predios
                    </p>
                  </div>
                </div>
              </Card>
            )}
            {solicitudSeleccionada ? (
              solicitudSeleccionada.estado !== "Ejecutada" &&
              solicitudSeleccionada.estado !== "Rechazada" ? (
                <PredioManager solicitud={solicitudSeleccionada} />
              ) : (
                <Card className="p-6 bg-yellow-50 border-yellow-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                      <span className="text-yellow-600">⚠️</span>
                    </div>
                    <div>
                      <p className="text-yellow-900">
                        No se pueden asociar o desasociar predios a solicitudes
                        en estado "{solicitudSeleccionada.estado}"
                      </p>
                      <p className="text-yellow-700 text-sm mt-1">
                        Solo se permiten modificaciones en solicitudes en
                        estados: Pendiente, En Proceso o Revisión
                      </p>
                    </div>
                  </div>
                </Card>
              )
            ) : (
              <Card className="p-12 text-center bg-white border-dashed border-2 border-gray-300 h-full flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-gray-900">Gestión de Predios</h3>
                    <p className="text-gray-500 mt-1">
                      Selecciona una solicitud para gestionar sus predios
                      asociados
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
