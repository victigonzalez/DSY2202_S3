import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RegistroComponent } from './registro.component';

/**
 * PRUEBAS UNITARIAS del componente de Registro (Jasmine + Karma).
 * Verifican que el componente se cree y que el formulario reactivo
 * valide correctamente según las reglas definidas.
 */
describe('RegistroComponent', () => {
  let component: RegistroComponent;
  let fixture: ComponentFixture<RegistroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Es un componente standalone: se importa directamente.
      imports: [RegistroComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crearse el componente correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('el formulario debe ser inválido cuando está vacío', () => {
    expect(component.formulario.valid).toBeFalse();
  });

  it('el formulario debe ser válido con datos correctos', () => {
    component.formulario.setValue({
      nombre: 'Víctor González',
      usuario: 'victor_gamer',
      correo: 'victor@correo.cl',
      password: 'Abc123',
      confirmarPassword: 'Abc123',
      fechaNacimiento: '2000-05-10',
      direccion: '' // opcional, puede ir vacío
    });
    expect(component.formulario.valid).toBeTrue();
  });

  it('debe ser inválido si las contraseñas no coinciden', () => {
    component.formulario.setValue({
      nombre: 'Víctor González',
      usuario: 'victor_gamer',
      correo: 'victor@correo.cl',
      password: 'Abc123',
      confirmarPassword: 'Otra456',
      fechaNacimiento: '2000-05-10',
      direccion: ''
    });
    expect(component.formulario.valid).toBeFalse();
    expect(component.formulario.errors?.['noCoinciden']).toBeTrue();
  });

  it('el método limpiar() debe resetear el formulario', () => {
    component.formulario.patchValue({ nombre: 'Prueba' });
    component.limpiar();
    expect(component.formulario.get('nombre')?.value).toBeNull();
    expect(component.enviado).toBeFalse();
  });
});
