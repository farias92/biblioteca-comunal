import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SocioFormulario } from './socio-formulario';

describe('SocioFormulario', () => {
  let component: SocioFormulario;
  let fixture: ComponentFixture<SocioFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SocioFormulario],
    }).compileComponents();

    fixture = TestBed.createComponent(SocioFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
