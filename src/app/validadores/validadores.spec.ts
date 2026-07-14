import { FormControl, FormGroup } from '@angular/forms';
import { passwordValida, coincidenPasswords, edadMinima } from './validadores';

/**
 * PRUEBAS UNITARIAS de los validadores personalizados (Jasmine + Karma).
 * Validan que las reglas de los formularios funcionen correctamente.
 */
describe('Validadores personalizados', () => {

  // ---------- passwordValida ----------
  describe('passwordValida', () => {

    it('debe aceptar una contraseña válida (mayúscula + número + largo correcto)', () => {
      const control = new FormControl('Abc123');
      expect(passwordValida(control)).toBeNull();
    });

    it('debe rechazar una contraseña sin mayúscula', () => {
      const control = new FormControl('abc123');
      const resultado = passwordValida(control);
      expect(resultado?.['mayuscula']).toBeTrue();
    });

    it('debe rechazar una contraseña sin número', () => {
      const control = new FormControl('Abcdef');
      const resultado = passwordValida(control);
      expect(resultado?.['numero']).toBeTrue();
    });

    it('debe rechazar una contraseña demasiado corta', () => {
      const control = new FormControl('Ab1');
      const resultado = passwordValida(control);
      expect(resultado?.['longitud']).toBeTrue();
    });
  });

  // ---------- coincidenPasswords ----------
  describe('coincidenPasswords', () => {

    it('no debe dar error si las contraseñas coinciden', () => {
      const grupo = new FormGroup({
        password: new FormControl('Abc123'),
        confirmar: new FormControl('Abc123')
      });
      const validador = coincidenPasswords('password', 'confirmar');
      expect(validador(grupo)).toBeNull();
    });

    it('debe dar error si las contraseñas no coinciden', () => {
      const grupo = new FormGroup({
        password: new FormControl('Abc123'),
        confirmar: new FormControl('Otra456')
      });
      const validador = coincidenPasswords('password', 'confirmar');
      expect(validador(grupo)?.['noCoinciden']).toBeTrue();
    });
  });

  // ---------- edadMinima ----------
  describe('edadMinima', () => {

    it('debe aceptar a una persona mayor de 13 años', () => {
      const control = new FormControl('2000-01-01');
      const validador = edadMinima(13);
      expect(validador(control)).toBeNull();
    });

    it('debe rechazar a una persona menor de 13 años', () => {
      // Fecha de hace 5 años (claramente menor de 13).
      const hace5 = new Date();
      hace5.setFullYear(hace5.getFullYear() - 5);
      const control = new FormControl(hace5.toISOString().substring(0, 10));
      const validador = edadMinima(13);
      expect(validador(control)?.['menorEdad']).toBeTrue();
    });
  });
});
