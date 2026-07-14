import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validadores personalizados para los formularios reactivos.
 * Cada uno devuelve null si el valor es válido, o un objeto con el error
 * si no lo es. Angular los usa para marcar los campos como inválidos.
 */

/**
 * Valida la contraseña según las reglas de la actividad:
 * - Entre 6 y 18 caracteres.
 * - Al menos una letra mayúscula.
 * - Al menos un número.
 * Devuelve todas las reglas que NO se cumplen (puede devolver varias).
 */
export function passwordValida(control: AbstractControl): ValidationErrors | null {
  const valor: string = control.value || '';
  if (valor === '') {
    return null; // el "required" se encarga del campo vacío
  }

  const errores: ValidationErrors = {};

  if (valor.length < 6 || valor.length > 18) {
    errores['longitud'] = true;
  }
  if (!/[A-Z]/.test(valor)) {
    errores['mayuscula'] = true;
  }
  if (!/[0-9]/.test(valor)) {
    errores['numero'] = true;
  }

  // Si no hay errores, el objeto está vacío -> devolvemos null (válido).
  return Object.keys(errores).length > 0 ? errores : null;
}

/**
 * Validador de grupo: verifica que dos contraseñas coincidan.
 * Se aplica al FormGroup, no a un campo individual.
 * @param campo1 nombre del control de la contraseña
 * @param campo2 nombre del control de la confirmación
 */
export function coincidenPasswords(campo1: string, campo2: string): ValidatorFn {
  return (grupo: AbstractControl): ValidationErrors | null => {
    const pass = grupo.get(campo1)?.value;
    const confirmar = grupo.get(campo2)?.value;

    // Si aún no se escribe la confirmación, no marcamos error todavía.
    if (!confirmar) {
      return null;
    }
    return pass === confirmar ? null : { noCoinciden: true };
  };
}

/**
 * Validador de edad mínima a partir de una fecha de nacimiento.
 * @param min edad mínima permitida (ej: 13)
 */
export function edadMinima(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;
    if (!valor) {
      return null; // el "required" se encarga del campo vacío
    }

    const fechaNac = new Date(valor);
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const m = hoy.getMonth() - fechaNac.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }

    return edad >= min ? null : { menorEdad: true };
  };
}
