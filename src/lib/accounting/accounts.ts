// ============================================================
// FinanceFlow - Complete Chart of Accounts
// Comprehensive catalog with ALL account types
// ============================================================

import { Account } from './types';

export const CHART_OF_ACCOUNTS: Account[] = [
  // ========== ACTIVO CORRIENTE ==========
  // Efectivo y equivalentes
  { code: '1101', name: 'Caja', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Efectivo en caja', isContra: false },
  { code: '1102', name: 'Caja chica', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Fondo fijo de caja chica', isContra: false },
  { code: '1103', name: 'Bancos', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Depósitos bancarios a la vista', isContra: false },
  { code: '1104', name: 'Inversiones temporales', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Inversiones en valores de fácil realización', isContra: false },

  // Cuentas por cobrar
  { code: '1201', name: 'Clientes', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Cuentas por cobrar a clientes', isContra: false },
  { code: '1202', name: 'Documentos por cobrar', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Pagarés y letras por cobrar', isContra: false },
  { code: '1203', name: 'Cuentas por cobrar empleados', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Anticipos y préstamos al personal', isContra: false },
  { code: '1204', name: 'Deudores diversos', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Cuentas por cobrar no comerciales', isContra: false },
  { code: '1205', name: 'Intereses por cobrar', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Intereses devengados por cobrar', isContra: false },
  { code: '1209', name: 'Provisión para cuentas incobrables', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'haber', description: 'Estimación de cuentas de dudoso cobro', isContra: true, parentCode: '1201' },

  // Inventarios
  { code: '1301', name: 'Inventario', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Inventario de mercancías', isContra: false },
  { code: '1302', name: 'Mercancías', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Mercancías disponibles para la venta', isContra: false },
  { code: '1303', name: 'Materia prima', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Materiales para producción', isContra: false },
  { code: '1304', name: 'Productos en proceso', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Bienes en proceso de fabricación', isContra: false },
  { code: '1305', name: 'Productos terminados', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Bienes listos para la venta', isContra: false },
  { code: '1306', name: 'Suministros', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Suministros de oficina y otros', isContra: false },
  { code: '1307', name: 'Envases y embalajes', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Envases para venta y empaque', isContra: false },

  // Pagos anticipados
  { code: '1401', name: 'Seguros pagados por anticipado', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Pólizas de seguro anticipadas', isContra: false },
  { code: '1402', name: 'Rentas pagadas por anticipado', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Alquileres pagados anticipadamente', isContra: false },
  { code: '1403', name: 'Intereses pagados por anticipado', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Intereses anticipados', isContra: false },
  { code: '1404', name: 'Papelería y útiles', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Papelería y útiles de oficina', isContra: false },
  { code: '1405', name: 'Propaganda y publicidad anticipada', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Publicidad pagada por anticipado', isContra: false },

  // IVA e Impuestos
  { code: '1501', name: 'IVA acreditable', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'IVA pagado en compras pendiente de acreditar', isContra: false },
  { code: '1502', name: 'ISR por recuperar', category: 'activo', subCategory: 'activo_corriente', type: 'real', normalSide: 'debe', description: 'Impuesto sobre la renta a favor', isContra: false },

  // ========== ACTIVO NO CORRIENTE ==========
  // Propiedades, planta y equipo
  { code: '2101', name: 'Terrenos', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Terrenos de propiedad de la empresa', isContra: false },
  { code: '2102', name: 'Edificios', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Edificaciones de la empresa', isContra: false },
  { code: '2103', name: 'Depreciación acumulada de edificios', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'haber', description: 'Depreciación de edificios', isContra: true, parentCode: '2102' },
  { code: '2104', name: 'Maquinaria y equipo', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Maquinaria y equipo de producción', isContra: false },
  { code: '2105', name: 'Depreciación acumulada de maquinaria', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'haber', description: 'Depreciación de maquinaria', isContra: true, parentCode: '2104' },
  { code: '2106', name: 'Equipo de transporte', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Vehículos de la empresa', isContra: false },
  { code: '2107', name: 'Depreciación acumulada de transporte', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'haber', description: 'Depreciación de equipo de transporte', isContra: true, parentCode: '2106' },
  { code: '2108', name: 'Equipo de oficina', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Mobiliario y equipo de oficina', isContra: false },
  { code: '2109', name: 'Depreciación acumulada equipo oficina', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'haber', description: 'Depreciación de equipo de oficina', isContra: true, parentCode: '2108' },
  { code: '2110', name: 'Equipo de cómputo', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Computadoras y periféricos', isContra: false },
  { code: '2111', name: 'Depreciación acumulada equipo cómputo', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'haber', description: 'Depreciación de equipo de cómputo', isContra: true, parentCode: '2110' },
  { code: '2112', name: 'Instalaciones', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Adaptaciones y mejoras a locales', isContra: false },

  // Intangibles
  { code: '2201', name: 'Patentes', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Derechos de patente', isContra: false },
  { code: '2202', name: 'Marcas', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Derechos de marca registrada', isContra: false },
  { code: '2203', name: 'Franquicias', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Derechos de franquicia', isContra: false },
  { code: '2204', name: 'Derechos de autor', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Propiedad intelectual', isContra: false },
  { code: '2205', name: 'Crédito mercantil', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Plusvalía o goodwill', isContra: false },
  { code: '2206', name: 'Gastos de constitución', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Gastos de organización de la empresa', isContra: false },
  { code: '2207', name: 'Gastos de instalación', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Gastos de acondicionamiento', isContra: false },
  { code: '2208', name: 'Amortización acumulada intangibles', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'haber', description: 'Amortización de activos intangibles', isContra: true },

  // Inversiones permanentes
  { code: '2301', name: 'Inversiones permanentes', category: 'activo', subCategory: 'activo_no_corriente', type: 'real', normalSide: 'debe', description: 'Inversiones a largo plazo', isContra: false },

  // ========== PASIVO CORRIENTE ==========
  { code: '3101', name: 'Proveedores', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Cuentas por pagar a proveedores', isContra: false },
  { code: '3102', name: 'Documentos por pagar', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Pagarés y letras por pagar a corto plazo', isContra: false },
  { code: '3103', name: 'Acreedores diversos', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Cuentas por pagar no comerciales', isContra: false },
  { code: '3104', name: 'Intereses por pagar', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Intereses devengados por pagar', isContra: false },
  { code: '3105', name: 'Sueldos por pagar', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Nómina pendiente de pago', isContra: false },
  { code: '3106', name: 'Impuestos por pagar', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Obligaciones fiscales pendientes', isContra: false },
  { code: '3107', name: 'IVA trasladado', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'IVA cobrado en ventas', isContra: false },
  { code: '3108', name: 'ISR por pagar', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Impuesto sobre la renta por pagar', isContra: false },
  { code: '3109', name: 'Cuotas por pagar IMSS', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Cuotas obrero-patronales', isContra: false },
  { code: '3110', name: 'Retenciones por pagar', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Retenciones de ISR y otros', isContra: false },
  { code: '3111', name: 'Dividendos por pagar', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Dividendos declarados y no pagados', isContra: false },
  { code: '3112', name: 'Rentas cobradas por anticipado', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Alquileres cobrados anticipadamente', isContra: false },
  { code: '3113', name: 'Intereses cobrados por anticipado', category: 'pasivo', subCategory: 'pasivo_corriente', type: 'real', normalSide: 'haber', description: 'Intereses cobrados por adelantado', isContra: false },

  // ========== PASIVO NO CORRIENTE ==========
  { code: '4101', name: 'Préstamos bancarios LP', category: 'pasivo', subCategory: 'pasivo_no_corriente', type: 'real', normalSide: 'haber', description: 'Préstamos bancarios a largo plazo', isContra: false },
  { code: '4102', name: 'Documentos por pagar LP', category: 'pasivo', subCategory: 'pasivo_no_corriente', type: 'real', normalSide: 'haber', description: 'Pagarés a largo plazo', isContra: false },
  { code: '4103', name: 'Hipotecas por pagar', category: 'pasivo', subCategory: 'pasivo_no_corriente', type: 'real', normalSide: 'haber', description: 'Créditos hipotecarios', isContra: false },
  { code: '4104', name: 'Obligaciones por pagar', category: 'pasivo', subCategory: 'pasivo_no_corriente', type: 'real', normalSide: 'haber', description: 'Bonos y obligaciones emitidas', isContra: false },
  { code: '4105', name: 'Acreedores hipotecarios', category: 'pasivo', subCategory: 'pasivo_no_corriente', type: 'real', normalSide: 'haber', description: 'Acreedores con garantía hipotecaria', isContra: false },

  // ========== PATRIMONIO ==========
  { code: '5101', name: 'Capital', category: 'patrimonio', subCategory: 'patrimonio_capital', type: 'real', normalSide: 'haber', description: 'Capital social o contribuido', isContra: false },
  { code: '5102', name: 'Capital social', category: 'patrimonio', subCategory: 'patrimonio_capital', type: 'real', normalSide: 'haber', description: 'Capital representado por acciones', isContra: false },
  { code: '5103', name: 'Aportaciones para futuros aumentos de capital', category: 'patrimonio', subCategory: 'patrimonio_capital', type: 'real', normalSide: 'haber', description: 'Primas en colocación de acciones', isContra: false },
  { code: '5104', name: 'Donaciones', category: 'patrimonio', subCategory: 'patrimonio_capital', type: 'real', normalSide: 'haber', description: 'Donaciones recibidas', isContra: false },
  { code: '5201', name: 'Utilidades retenidas', category: 'patrimonio', subCategory: 'patrimonio_resultado', type: 'real', normalSide: 'haber', description: 'Utilidades acumuladas de ejercicios anteriores', isContra: false },
  { code: '5202', name: 'Reserva legal', category: 'patrimonio', subCategory: 'patrimonio_resultado', type: 'real', normalSide: 'haber', description: 'Reserva legal obligatoria', isContra: false },
  { code: '5203', name: 'Resultado del ejercicio', category: 'patrimonio', subCategory: 'patrimonio_resultado', type: 'real', normalSide: 'haber', description: 'Utilidad o pérdida del periodo', isContra: false },
  { code: '5204', name: 'Déficit', category: 'patrimonio', subCategory: 'patrimonio_resultado', type: 'real', normalSide: 'debe', description: 'Pérdidas acumuladas', isContra: true },

  // ========== INGRESOS ==========
  { code: '6101', name: 'Ventas', category: 'ingreso', subCategory: 'ingreso_operativo', type: 'nominal', normalSide: 'haber', description: 'Ingresos por venta de mercancías', isContra: false },
  { code: '6102', name: 'Devoluciones sobre ventas', category: 'ingreso', subCategory: 'ingreso_operativo', type: 'nominal', normalSide: 'debe', description: 'Mercancía devuelta por clientes', isContra: true, parentCode: '6101' },
  { code: '6103', name: 'Rebajas sobre ventas', category: 'ingreso', subCategory: 'ingreso_operativo', type: 'nominal', normalSide: 'debe', description: 'Descuentos concedidos después de la venta', isContra: true, parentCode: '6101' },
  { code: '6104', name: 'Descuentos sobre ventas', category: 'ingreso', subCategory: 'ingreso_operativo', type: 'nominal', normalSide: 'debe', description: 'Descuentos por pronto pago', isContra: true, parentCode: '6101' },
  { code: '6105', name: 'Honorarios percibidos', category: 'ingreso', subCategory: 'ingreso_operativo', type: 'nominal', normalSide: 'haber', description: 'Ingresos por servicios profesionales', isContra: false },
  { code: '6106', name: 'Comisiones percibidas', category: 'ingreso', subCategory: 'ingreso_operativo', type: 'nominal', normalSide: 'haber', description: 'Ingresos por comisiones', isContra: false },
  { code: '6201', name: 'Ingresos financieros', category: 'ingreso', subCategory: 'ingreso_no_operativo', type: 'nominal', normalSide: 'haber', description: 'Intereses, dividendos y ganancias cambiarias', isContra: false },
  { code: '6202', name: 'Ganancia en venta de activos', category: 'ingreso', subCategory: 'ingreso_no_operativo', type: 'nominal', normalSide: 'haber', description: 'Ganancia por disposición de activos fijos', isContra: false },
  { code: '6203', name: 'Otros ingresos', category: 'ingreso', subCategory: 'ingreso_no_operativo', type: 'nominal', normalSide: 'haber', description: 'Ingresos no operativos diversos', isContra: false },

  // ========== GASTOS ==========
  // Costo de ventas
  { code: '7101', name: 'Costo de ventas', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Costo de la mercancía vendida', isContra: false },
  { code: '7102', name: 'Compras', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Adquisición de mercancías', isContra: false },
  { code: '7103', name: 'Devoluciones sobre compras', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'haber', description: 'Mercancía devuelta a proveedores', isContra: true, parentCode: '7102' },
  { code: '7104', name: 'Rebajas sobre compras', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'haber', description: 'Descuentos obtenidos en compras', isContra: true, parentCode: '7102' },
  { code: '7105', name: 'Descuentos sobre compras', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'haber', description: 'Descuentos por pronto pago en compras', isContra: true, parentCode: '7102' },
  { code: '7106', name: 'Fletes sobre compras', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gastos de transporte en compras', isContra: false },

  // Gastos de venta
  { code: '7201', name: 'Gastos de ventas', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gastos directos de venta', isContra: false },
  { code: '7202', name: 'Gastos de publicidad', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Publicidad y propaganda', isContra: false },
  { code: '7203', name: 'Gastos de distribución', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gastos de entrega y transporte de ventas', isContra: false },
  { code: '7204', name: 'Comisiones de ventas', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Comisiones pagadas a vendedores', isContra: false },

  // Gastos de administración
  { code: '7301', name: 'Gastos de administración', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gastos administrativos generales', isContra: false },
  { code: '7302', name: 'Sueldos y salarios', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Remuneraciones al personal', isContra: false },
  { code: '7303', name: 'Renta del local', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Alquiler de locales', isContra: false },
  { code: '7304', name: 'Servicios públicos', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Luz, agua, teléfono, internet', isContra: false },
  { code: '7305', name: 'Depreciación de edificios', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gasto por depreciación de edificios', isContra: false },
  { code: '7306', name: 'Depreciación de maquinaria', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gasto por depreciación de maquinaria', isContra: false },
  { code: '7307', name: 'Depreciación de equipo de transporte', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gasto por depreciación de vehículos', isContra: false },
  { code: '7308', name: 'Depreciación de equipo de oficina', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gasto por depreciación de mobiliario', isContra: false },
  { code: '7309', name: 'Depreciación de equipo de cómputo', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gasto por depreciación de computadoras', isContra: false },
  { code: '7310', name: 'Amortización de gastos de instalación', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Amortización de gastos de organización', isContra: false },
  { code: '7311', name: 'Seguros', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Primas de seguro', isContra: false },
  { code: '7312', name: 'Gastos de representación', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Gastos de representación y relaciones públicas', isContra: false },
  { code: '7313', name: 'Gastos de oficina', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Papelería, útiles y gastos menores', isContra: false },
  { code: '7314', name: 'Mantenimiento y reparaciones', category: 'gasto', subCategory: 'gasto_operativo', type: 'nominal', normalSide: 'debe', description: 'Mantenimiento de activos fijos', isContra: false },

  // Gastos financieros
  { code: '7401', name: 'Gastos financieros', category: 'gasto', subCategory: 'gasto_no_operativo', type: 'nominal', normalSide: 'debe', description: 'Intereses, comisiones bancarias y pérdidas cambiarias', isContra: false },
  { code: '7402', name: 'Pérdida en venta de activos', category: 'gasto', subCategory: 'gasto_no_operativo', type: 'nominal', normalSide: 'debe', description: 'Pérdida por disposición de activos fijos', isContra: false },
  { code: '7403', name: 'Otros gastos', category: 'gasto', subCategory: 'gasto_no_operativo', type: 'nominal', normalSide: 'debe', description: 'Gastos no operativos diversos', isContra: false },

  // ========== CUENTAS DE ORDEN ==========
  { code: '8101', name: 'Bienes en custodia', category: 'orden', subCategory: 'orden_deudora', type: 'orden', normalSide: 'debe', description: 'Bienes recibidos en custodia', isContra: false },
  { code: '8102', name: 'Bienes dados en garantía', category: 'orden', subCategory: 'orden_deudora', type: 'orden', normalSide: 'debe', description: 'Bienes entregados como garantía', isContra: false },
  { code: '8103', name: 'Documentos descontados', category: 'orden', subCategory: 'orden_deudora', type: 'orden', normalSide: 'debe', description: 'Documentos descontados en bancos', isContra: false },
  { code: '8104', name: 'Juicios pendientes', category: 'orden', subCategory: 'orden_deudora', type: 'orden', normalSide: 'debe', description: 'Litigios en proceso', isContra: false },
  { code: '9101', name: 'Responsabilidad por bienes en custodia', category: 'orden', subCategory: 'orden_acreedora', type: 'orden', normalSide: 'haber', description: 'Contrapartida de bienes en custodia', isContra: false },
  { code: '9102', name: 'Responsabilidad por garantías', category: 'orden', subCategory: 'orden_acreedora', type: 'orden', normalSide: 'haber', description: 'Contrapartida de bienes en garantía', isContra: false },
  { code: '9103', name: 'Responsabilidad por documentos descontados', category: 'orden', subCategory: 'orden_acreedora', type: 'orden', normalSide: 'haber', description: 'Contrapartida de documentos descontados', isContra: false },
  { code: '9104', name: 'Responsabilidad por juicios', category: 'orden', subCategory: 'orden_acreedora', type: 'orden', normalSide: 'haber', description: 'Contrapartida de juicios pendientes', isContra: false },
];

// Map for quick lookup by name (lowercase)
export const ACCOUNT_BY_NAME: Record<string, Account> = {};
for (const acc of CHART_OF_ACCOUNTS) {
  ACCOUNT_BY_NAME[acc.name.toLowerCase()] = acc;
}

// Map for quick lookup by code
export const ACCOUNT_BY_CODE: Record<string, Account> = {};
for (const acc of CHART_OF_ACCOUNTS) {
  ACCOUNT_BY_CODE[acc.code] = acc;
}

// Account name aliases (common names that map to standard accounts)
export const ACCOUNT_ALIASES: Record<string, string> = {
  'efectivo': 'Caja',
  'dinero': 'Caja',
  'caja general': 'Caja',
  'fondos': 'Caja',
  'banco': 'Bancos',
  'cuenta bancaria': 'Bancos',
  'cuentas bancarias': 'Bancos',
  'cuentas por cobrar': 'Clientes',
  'clientes por cobrar': 'Clientes',
  'deudores': 'Clientes',
  'cuentas por cobrar comerciales': 'Clientes',
  'pagaré por cobrar': 'Documentos por cobrar',
  'letras por cobrar': 'Documentos por cobrar',
  'efectos por cobrar': 'Documentos por cobrar',
  'mercadería': 'Mercancías',
  'mercaderias': 'Mercancías',
  'mercancias': 'Mercancías',
  'existencias': 'Inventario',
  'almacén': 'Inventario',
  'almacen': 'Inventario',
  'inventarios': 'Inventario',
  'acciones': 'Inversiones temporales',
  'valores': 'Inversiones temporales',
  'terreno': 'Terrenos',
  'edificio': 'Edificios',
  'vehículo': 'Equipo de transporte',
  'vehiculos': 'Equipo de transporte',
  'vehículo': 'Equipo de transporte',
  'autos': 'Equipo de transporte',
  'mobiliario': 'Equipo de oficina',
  'muebles': 'Equipo de oficina',
  'equipos': 'Equipo de oficina',
  'computadoras': 'Equipo de cómputo',
  'computo': 'Equipo de cómputo',
  'cuentas por pagar comerciales': 'Proveedores',
  'acreedores': 'Acreedores diversos',
  'pagaré por pagar': 'Documentos por pagar',
  'letras por pagar': 'Documentos por pagar',
  'efectos por pagar': 'Documentos por pagar',
  'prestamo': 'Préstamos bancarios LP',
  'préstamo': 'Préstamos bancarios LP',
  'préstamos': 'Préstamos bancarios LP',
  'credito': 'Préstamos bancarios LP',
  'crédito': 'Préstamos bancarios LP',
  'hipoteca': 'Hipotecas por pagar',
  'capital social': 'Capital',
  'capital contable': 'Capital',
  'aportacion': 'Capital',
  'aportación': 'Capital',
  'utilidad': 'Utilidades retenidas',
  'utilidades': 'Utilidades retenidas',
  'reservas': 'Reserva legal',
  'venta': 'Ventas',
  'ingresos por ventas': 'Ventas',
  'ingreso por ventas': 'Ventas',
  'devoluciones en ventas': 'Devoluciones sobre ventas',
  'rebajas en ventas': 'Rebajas sobre ventas',
  'descuentos en ventas': 'Descuentos sobre ventas',
  'costo de mercancía vendida': 'Costo de ventas',
  'costo de mercancias vendidas': 'Costo de ventas',
  'costo de mercadería vendida': 'Costo de ventas',
  'compra': 'Compras',
  'devoluciones en compras': 'Devoluciones sobre compras',
  'rebajas en compras': 'Rebajas sobre compras',
  'descuentos en compras': 'Descuentos sobre compras',
  'flete': 'Fletes sobre compras',
  'fletes': 'Fletes sobre compras',
  'gastos de venta': 'Gastos de ventas',
  'gastos de mercadeo': 'Gastos de ventas',
  'gastos de mercadeo y publicidad': 'Gastos de publicidad',
  'publicidad': 'Gastos de publicidad',
  'propaganda': 'Gastos de publicidad',
  'gastos de administracion': 'Gastos de administración',
  'gastos administrativos': 'Gastos de administración',
  'gastos generales': 'Gastos de administración',
  'nómina': 'Sueldos y salarios',
  'nomina': 'Sueldos y salarios',
  'salarios': 'Sueldos y salarios',
  'sueldos': 'Sueldos y salarios',
  'renta': 'Renta del local',
  'alquiler': 'Renta del local',
  'alquileres': 'Renta del local',
  'servicios': 'Servicios públicos',
  'luz': 'Servicios públicos',
  'agua': 'Servicios públicos',
  'teléfono': 'Servicios públicos',
  'telefono': 'Servicios públicos',
  'internet': 'Servicios públicos',
  'intereses': 'Gastos financieros',
  'comisión bancaria': 'Gastos financieros',
  'comision bancaria': 'Gastos financieros',
  'gastos bancarios': 'Gastos financieros',
  'ingresos financieros': 'Ingresos financieros',
  'intereses ganados': 'Ingresos financieros',
  'chequera': 'Gastos financieros',
  'iva': 'IVA acreditable',
  'iva por pagar': 'IVA trasladado',
  'isr': 'ISR por pagar',
  'impuestos': 'Impuestos por pagar',
  'amortización': 'Amortización de gastos de instalación',
  'amortizacion': 'Amortización de gastos de instalación',
  'seguro': 'Seguros',
  'seguros pagados': 'Seguros',
  'mantenimiento': 'Mantenimiento y reparaciones',
  'reparación': 'Mantenimiento y reparaciones',
  'reparacion': 'Mantenimiento y reparaciones',
  'depreciación': 'Depreciación de equipo de oficina',
  'depreciacion': 'Depreciación de equipo de oficina',
};

export function resolveAccountName(input: string): Account | null {
  const lower = input.toLowerCase().trim();
  
  // Direct match
  if (ACCOUNT_BY_NAME[lower]) return ACCOUNT_BY_NAME[lower];
  
  // Alias match
  if (ACCOUNT_ALIASES[lower]) {
    return ACCOUNT_BY_NAME[ACCOUNT_ALIASES[lower].toLowerCase()] || null;
  }
  
  // Partial match
  for (const acc of CHART_OF_ACCOUNTS) {
    if (acc.name.toLowerCase().includes(lower) || lower.includes(acc.name.toLowerCase())) {
      return acc;
    }
  }
  
  // Alias partial match
  for (const [alias, standardName] of Object.entries(ACCOUNT_ALIASES)) {
    if (alias.includes(lower) || lower.includes(alias)) {
      return ACCOUNT_BY_NAME[standardName.toLowerCase()] || null;
    }
  }
  
  return null;
}

export function createCustomAccount(name: string, category: AccountCategory): Account {
  const subCatMap: Record<AccountCategory, string> = {
    activo: 'activo_corriente',
    pasivo: 'pasivo_corriente',
    patrimonio: 'patrimonio_capital',
    ingreso: 'ingreso_operativo',
    gasto: 'gasto_operativo',
    orden: 'orden_deudora',
  };
  
  const normalSideMap: Record<AccountCategory, 'debe' | 'haber'> = {
    activo: 'debe',
    pasivo: 'haber',
    patrimonio: 'haber',
    ingreso: 'haber',
    gasto: 'debe',
    orden: 'debe',
  };
  
  const typeMap: Record<AccountCategory, 'real' | 'nominal' | 'orden'> = {
    activo: 'real',
    pasivo: 'real',
    patrimonio: 'real',
    ingreso: 'nominal',
    gasto: 'nominal',
    orden: 'orden',
  };
  
  return {
    code: `9${Date.now()}`,
    name,
    category,
    subCategory: subCatMap[category] as any,
    type: typeMap[category],
    normalSide: normalSideMap[category],
    description: `Cuenta personalizada: ${name}`,
    isContra: false,
  };
}
