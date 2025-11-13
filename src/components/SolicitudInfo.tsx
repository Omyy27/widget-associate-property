import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Solicitud } from '../App';
import { Calendar, User, FileText, UserCog, Radio } from 'lucide-react';

interface SolicitudInfoProps {
  solicitud: Solicitud;
}

const estadoColors: Record<Solicitud['estado'], string> = {
  'Pendiente': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'En Proceso': 'bg-blue-100 text-blue-800 border-blue-200',
  'Revisión': 'bg-purple-100 text-purple-800 border-purple-200',
  'Aprobada': 'bg-green-100 text-green-800 border-green-200',
  'Ejecutada': 'bg-gray-100 text-gray-800 border-gray-200',
  'Rechazada': 'bg-red-100 text-red-800 border-red-200'
};

export function SolicitudInfo({ solicitud }: SolicitudInfoProps) {
  return (
    <Card className="p-6 bg-white">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-gray-900 mb-1">Información de la Solicitud</h2>
            <p className="text-gray-600 text-sm">
              Detalles y estado actual de la solicitud seleccionada
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {/* Columna Izquierda */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Número de Solicitud</p>
                <p className="text-gray-900">{solicitud.numeroSolicitud}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                <User className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Solicitante</p>
                <p className="text-gray-900">{solicitud.solicitante}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Fecha de Creación</p>
                <p className="text-gray-900">
                  {new Date(solicitud.fechaCreacion).toLocaleDateString('es-CO', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Columna Derecha */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                <FileText className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Clase/tipo de Solicitud</p>
                <p className="text-gray-900">{solicitud.tipoSolicitud}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                <UserCog className="h-5 w-5 text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500 mb-0">Estado de solicitud</p>
                <Badge 
                  className={`${estadoColors[solicitud.estado]} border`}
                  variant="outline"
                >
                  {solicitud.estado}
                </Badge>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center flex-shrink-0">
                <Radio className="h-5 w-5 text-slate-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Canal de radicación</p>
                <Badge 
                  className="bg-slate-100 text-slate-800 border-slate-200"
                  variant="outline"
                >
                  {solicitud.canalRadicacion}
                </Badge>
              </div>
            </div>
          </div>
        </div>        
      </div>
    </Card>
  );
}
