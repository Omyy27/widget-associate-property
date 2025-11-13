import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  Plus, 
  Search, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Trash2,
  Eye,
  Building2
} from 'lucide-react';
import { Solicitud, Predio } from '../App';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface PredioManagerProps {
  solicitud: Solicitud;
}

// Datos mock de predios existentes en BD
const prediosEnBD: Predio[] = [
  {
    id: '1',
    codigoPredio: '470010002000000060911900003578',
    direccion: 'Calle 10 #15-30, Santa Marta',
    propietario: ['María Rodríguez'],
    estado: 'Activo',
    tieneSolicitudActiva: false
  },
  {
    id: '2',
    codigoPredio: '470010002000000060911900003579',
    direccion: 'Carrera 5 #20-45, Santa Marta',
    propietario: ['Pedro Sánchez', 'Ana Torres García'],
    estado: 'Activo',
    tieneSolicitudActiva: true,
    solicitudAsociada: 'SOL-2025-005'
  },
  {
    id: '3',
    codigoPredio: '470010002000000060911900003580',
    direccion: 'Avenida del Rio #100-20, Santa Marta',
    propietario: ['Ana Torres Gómez', 'Carlos Martínez López', 'María Elena Pérez'],
    estado: 'Activo',
    tieneSolicitudActiva: false
  },
  {
    id: '4',
    codigoPredio: '470010002000000060911900003581',
    direccion: 'Calle 22 #8-15, Santa Marta',
    propietario: ['Luis García'],
    estado: 'Activo',
    tieneSolicitudActiva: false
  }
];

export function PredioManager({ solicitud }: PredioManagerProps) {
  const [tipoBusqueda, setTipoBusqueda] = useState<"codigo" | "direccion" | "matricula">("codigo");
  const [valorBusqueda, setValorBusqueda] = useState('');
  const [filtroBusqueda, setFiltroBusqueda] = useState('');
  const [prediosAsociados, setPrediosAsociados] = useState<Predio[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [resultadosBusqueda, setResultadosBusqueda] = useState<Predio[]>([]);
  const [tipoRelacionPorResultado, setTipoRelacionPorResultado] = useState<Record<string, "Directa" | "Colindante">>({});
  const [validacion, setValidacion] = useState<{
    tipo: 'success' | 'error' | 'warning' | null;
    mensaje: string;
    predio?: Predio;
  }>({ tipo: null, mensaje: '' });

  const buscarPredios = () => {
    if (!valorBusqueda.trim()) {
      setValidacion({
        tipo: 'error',
        mensaje: 'Por favor ingresa un valor para buscar'
      });
      return;
    }

    setBuscando(true);
    setValidacion({ tipo: null, mensaje: '' });

    // Simular búsqueda con delay
    setTimeout(() => {
      let resultados: Predio[] = [];

      if (tipoBusqueda === 'codigo') {
        resultados = prediosEnBD.filter(p =>
          p.codigoPredio.toLowerCase().includes(valorBusqueda.toLowerCase())
        );
      } else if (tipoBusqueda === 'direccion') {
        resultados = prediosEnBD.filter(p =>
          p.direccion.toLowerCase().includes(valorBusqueda.toLowerCase())
        );
      } else if (tipoBusqueda === 'matricula') {
        resultados = prediosEnBD.filter(p =>
          p.codigoPredio.toLowerCase().includes(valorBusqueda.toLowerCase())
        );
      }

      // Limitar a 5 resultados máximo
      resultados = resultados.slice(0, 5);

      if (resultados.length === 0) {
        setValidacion({
          tipo: 'error',
          mensaje: `No se encontraron predios con ${tipoBusqueda} "${valorBusqueda}"`
        });
      } else {
        setValidacion({
          tipo: 'success',
          mensaje: `Se encontraron ${resultados.length} predio(s)`
        });
      }

      setResultadosBusqueda(resultados);
      setBuscando(false);
    }, 800);
  };

  const agregarPredioDesdeResultado = (predio: Predio, tipoRelacion: "Directa" | "Colindante") => {
    // Verificar si ya está asociado
    if (prediosAsociados.find(p => p.id === predio.id)) {
      setValidacion({
        tipo: 'warning',
        mensaje: 'Este predio ya está asociado a la solicitud actual'
      });
      return;
    }

    // Verificar si tiene solicitud activa
    if (predio.tieneSolicitudActiva) {
      setValidacion({
        tipo: 'error',
        mensaje: `El predio tiene una solicitud activa en curso (${predio.solicitudAsociada}). No se puede asociar a otra solicitud.`,
        predio: predio
      });
      return;
    }

    // Agregar predio
    const predioConRelacion = { ...predio, tipoRelacion };
    setPrediosAsociados([...prediosAsociados, predioConRelacion]);
    setValidacion({
      tipo: 'success',
      mensaje: `Predio "${predio.codigoPredio}" agregado exitosamente`,
      predio: predio
    });
  };

  const desasociarPredio = (predioId: string) => {
    setPrediosAsociados(prediosAsociados.filter(p => p.id !== predioId));
    setValidacion({
      tipo: 'success',
      mensaje: 'Predio desasociado correctamente'
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      buscarPredios();
    }
  };

  // Filtrar predios asociados según búsqueda
  const prediosFiltrados = prediosAsociados.filter(predio => {
    const termino = filtroBusqueda.toLowerCase();
    return (
      predio.codigoPredio.toLowerCase().includes(termino) ||
      predio.direccion.toLowerCase().includes(termino) ||
      predio.propietario.some(prop => prop.toLowerCase().includes(termino))
    );
  });

  return (
    <Card className="p-6 bg-white h-[calc(100vh-180px)] flex flex-col">
      <div className="space-y-6 flex-shrink-0">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 mb-1">Gestión de Predios</h2>
            <p className="text-gray-600 text-sm">
              Asocia o desasocia predios a la solicitud {solicitud.numeroSolicitud}
            </p>
          </div>
          {prediosAsociados.length > 0 && (
            <div className="text-right">
              <p className="text-sm text-gray-500">Total de predios</p>
              <Badge className="bg-blue-100 text-blue-800 border-blue-200 mt-1" variant="outline">
                {prediosAsociados.length} {prediosAsociados.length === 1 ? 'predio' : 'predios'}
              </Badge>
            </div>
          )}
        </div>

        {/* Agregar Predio */}
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <h3 className="text-gray-900 mb-4">Buscar y Agregar Predio</h3>
          
          {/* Fila de búsqueda */}
          <div className="flex gap-3 mb-4">
            <div className="w-40 h-11 flex items-center">
              <Select 
                value={tipoBusqueda} 
                onValueChange={(value: string) => setTipoBusqueda(value as "codigo" | "direccion" | "matricula")}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Tipo de búsqueda" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="codigo">Código de predio</SelectItem>
                  <SelectItem value="direccion">Dirección</SelectItem>
                  <SelectItem value="matricula">Matrícula</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Ingresa el valor a buscar..."
                value={valorBusqueda}
                onChange={(e) => setValorBusqueda(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={buscando}
                className="h-11"
              />
            </div>
            <Button 
              onClick={buscarPredios}
              disabled={buscando}
              className="h-11 px-6"
            >
              {buscando ? (
                <>
                  <Search className="mr-2 h-4 w-4 animate-spin" />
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

          {/* Mensaje de validación */}
          {validacion.tipo && (
            <Alert 
              variant={validacion.tipo === 'error' ? 'destructive' : 'default'}
              className={
                validacion.tipo === 'success' ? 'bg-green-50 border-green-200' :
                validacion.tipo === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                ''
              }
            >
              {validacion.tipo === 'success' && <CheckCircle2 className="h-4 w-4 text-green-600" />}
              {validacion.tipo === 'warning' && <AlertCircle className="h-4 w-4 text-yellow-600" />}
              {validacion.tipo === 'error' && <XCircle className="h-4 w-4" />}
              <AlertDescription>
                {validacion.mensaje}
                {validacion.predio && (
                  <div className="mt-2 text-sm">
                    <p><strong>Dirección:</strong> {validacion.predio.direccion}</p>
                    <p><strong>Propietario(s):</strong> {validacion.predio.propietario.join(', ')}</p>
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}

          {/* Resultados de búsqueda */}
          {resultadosBusqueda.length > 0 && (
            <div className="mt-4 border border-gray-300 rounded-lg p-4 bg-white max-h-64 overflow-y-auto">
              <p className="text-sm font-semibold text-gray-700 mb-3">Resultados de búsqueda ({resultadosBusqueda.length}):</p>
              <div className="space-y-3 ">
                {resultadosBusqueda.map((predio) => (
                  <div key={predio.id} className="flex items-center gap-2 p-2 mb-2 border border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{predio.codigoPredio}</p>
                      <p className="text-xs text-gray-500">{predio.direccion}</p>
                    </div>
                    <div className="flex gap-2 items-center flex-shrink-0">
                      <div className="w-40">
                        <Select 
                          defaultValue="Directa"
                          onValueChange={(value: string) => {
                            setTipoRelacionPorResultado({
                              ...tipoRelacionPorResultado,
                              [predio.id]: value as "Directa" | "Colindante"
                            });
                          }}
                        >
                          <SelectTrigger className="h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Directa">Directa</SelectItem>
                            <SelectItem value="Colindante">Colindante</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => {
                          const tipoRelacion = tipoRelacionPorResultado[predio.id] || 'Directa';
                          agregarPredioDesdeResultado(predio, tipoRelacion);
                        }}
                        className="h-8 px-3"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Lista de Predios Asociados */}
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex items-center justify-between mb-4 gap-3">
            <h3 className="text-gray-900">
              Predios Asociados
            </h3>
            
            {prediosAsociados.length > 0 && (
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Buscar por código, dirección o propietario..."
                    value={filtroBusqueda}
                    onChange={(e) => setFiltroBusqueda(e.target.value)}
                    className="pl-9 h-9"
                  />
                </div>
              </div>
            )}
          </div>

          {prediosAsociados.length === 0 ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-gray-400" />
                </div>
                <div>
                  <p className="text-gray-600">No hay predios asociados</p>
                  <p className="text-gray-500 text-sm mt-1">
                    Agrega predios usando el formulario de arriba
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-gray-200 rounded-lg overflow-hidden flex-1 flex flex-col min-h-0">
              {prediosFiltrados.length === 0 ? (
                <div className="flex items-center justify-center h-32 text-gray-500">
                  <div className="text-center">
                    <p>No se encontraron predios con "{filtroBusqueda}"</p>
                    <p className="text-sm mt-1">Intenta con otro término de búsqueda</p>
                  </div>
                </div>
              ) : (
                <ScrollArea className="flex-1">
                  <Table>
                    <TableHeader className="sticky top-0 bg-white z-10">
                      <TableRow>
                        <TableHead className="text-center">#</TableHead>
                        <TableHead className="text-center">Código Predio</TableHead>
                        <TableHead className="text-center">Dirección</TableHead>
                        <TableHead className="text-center">Propietario</TableHead>
                        <TableHead className="text-center">Tipo de Relación</TableHead>
                        <TableHead className="text-center">Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {prediosFiltrados.map((predio, index) => (
                      <TableRow key={predio.id}>
                        <TableCell className="text-gray-500 text-center">
                          {index + 1}
                        </TableCell>
                        <TableCell className='text-center'>
                          <code className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm whitespace-nowrap">
                            {predio.codigoPredio}
                          </code>
                        </TableCell>
                        <TableCell className="max-w-xs text-center">{predio.direccion}</TableCell>
                        <TableCell className="text-center">{predio.propietario.join(', ')}</TableCell>
                        <TableCell className="text-center">
                          <Badge 
                            variant="outline"
                            className="bg-blue-50 text-blue-700 border-blue-200"
                          >
                            {predio.tipoRelacion || 'No especificado'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex gap-2 justify-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {}}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-1"
                              title="Ver detalles"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => desasociarPredio(predio.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1"
                              title="Desasociar predio"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              )}
            </div>
          )}
        </div>

      </div>
      
      {/* Botones de acción */}
      {prediosAsociados.length > 0 && (
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 flex-shrink-0 mt-4">
          <Button variant="outline">
            Cancelar
          </Button>
          <Button>
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Guardar Cambios ({prediosAsociados.length})
          </Button>
        </div>
      )}
    </Card>
  );
}
