/**
 * Modelo de los datos de ventas mensuales (archivo JSON local).
 */
export interface VentaMes {
  mes: string;
  monto: number;
  unidades: number;
}

export interface VentasMensuales {
  anio: number;
  moneda: string;
  ventas: VentaMes[];
}
