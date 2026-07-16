import { EstadoPlanVisitaPipe } from './EstadoPlanVisita.pipe';

describe('EstadoPlanVisitaPipe', () => {
  let pipe: EstadoPlanVisitaPipe;

  beforeEach(() => {
    console.log('******************* CODIGO NUEVO *******************');
    pipe = new EstadoPlanVisitaPipe();
  });

  it('traduce PLANNED a "Planificado"', () => {
    expect(pipe.transform('PLANNED')).toBe('Planificado');
  });

  it('traduce IN_PROGRESS a "En proceso"', () => {
    expect(pipe.transform('IN_PROGRESS')).toBe('En proceso');
  });

  it('traduce COMPLETED a "Completado"', () => {
    expect(pipe.transform('COMPLETED')).toBe('Completado');
  });

  it('devuelve el valor original si el estado no es reconocido', () => {
    expect(pipe.transform('ESTADO_DESCONOCIDO')).toBe('ESTADO_DESCONOCIDO');
  });
});
