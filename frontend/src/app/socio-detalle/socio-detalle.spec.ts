import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SocioDetalle } from './socio-detalle';

describe('SocioDetalle', () => {
  let component: SocioDetalle;
  let fixture: ComponentFixture<SocioDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SocioDetalle],
    }).compileComponents();

    fixture = TestBed.createComponent(SocioDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
