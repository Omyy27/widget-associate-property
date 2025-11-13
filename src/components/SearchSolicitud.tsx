import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, Loader2 } from 'lucide-react';
import { Solicitud } from '../App';
import { Alert, AlertDescription } from './ui/alert';

// Datos mock para simulación
const solicitudesMock: Solicitud[] = [
  {
    id: '1',
    numeroSolicitud: '14521',
    estado: 'En Proceso',
    fechaCreacion: '2025-01-15',
    solicitante: 'Juan Pérez García',
    tipoSolicitud: 'Mutación de Primera Clase - Cambio de propietario',
    canalRadicacion: 'Normal'
  },
  {
    id: '2',
    numeroSolicitud: '14522',
    estado: 'Pendiente',
    fechaCreacion: '2025-02-20',
    solicitante: 'Ana María López',
    tipoSolicitud: 'Mutación de Segunda Clase - Agregación con cambio de propietario, poseedor u ocupante',
    canalRadicacion: 'Ventanilla'
  },
  {
    id: '3',
    numeroSolicitud: '14523',
    estado: 'Ejecutada',
    fechaCreacion: '2025-01-05',
    solicitante: 'Carlos Martínez',
    tipoSolicitud: 'Rectificaciones - Área construida',
    canalRadicacion: 'Correo'
  },
  {
    id: '4',
    numeroSolicitud: '14524',
    estado: 'Revisión',
    fechaCreacion: '2025-03-01',
    solicitante: 'Laura Gómez Silva',
    tipoSolicitud: 'Cancelación de inscripciones catastrales - Cancelación de inscripciones catastrales por causas naturales o de fuerza',
    canalRadicacion: 'Oficio'
  }
];

interface SearchSolicitudProps {
  onSolicitudSelect: (solicitud: Solicitud | null) => void;
}

export function SearchSolicitud({ onSolicitudSelect }: SearchSolicitudProps) {
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const handleBuscar = () => {
    setError('');
    
    if (!busqueda.trim()) {
      setError('Por favor ingresa un número de solicitud');
      return;
    }

    setCargando(true);

    // Simular búsqueda con delay
    setTimeout(() => {
      const solicitudEncontrada = solicitudesMock.find(
        s => s.numeroSolicitud.toLowerCase().includes(busqueda.toLowerCase())
      );

      if (solicitudEncontrada) {
        onSolicitudSelect(solicitudEncontrada);
        setError('');
      } else {
        setError(`No se encontró ninguna solicitud con el número "${busqueda}"`);
        onSolicitudSelect(null);
      }

      setCargando(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBuscar();
    }
  };

  return (
    <Card className="p-6 bg-white">
      <div className="space-y-4">
        <div>
          <h2 className="text-gray-900 mb-1">Buscar Solicitud</h2>
          <p className="text-gray-600 text-sm">
            Ingresa el número de solicitud o NPBPN para buscar
          </p>
        </div>

        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Ej: SOL-2025-001"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={cargando}
              className="h-11"
            />
          </div>
          <Button 
            onClick={handleBuscar} 
            disabled={cargando}
            className="h-11 px-6"
          >
            {cargando ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Buscando...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Buscar
              </>
            )}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Ejemplos de búsqueda */}
        <div className="pt-2">
          <p className="text-xs text-gray-500 mb-2">Ejemplos para prueba:</p>
          <div className="flex flex-wrap gap-2">
            {solicitudesMock.map((sol) => (
              <button
                key={sol.id}
                onClick={() => {
                  setBusqueda(sol.numeroSolicitud);
                  setError('');
                }}
                className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
              >
                {sol.numeroSolicitud}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
