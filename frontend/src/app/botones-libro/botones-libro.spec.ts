import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonesLibro } from './botones-libro';

describe('BotonesLibro', () => {
  let component: BotonesLibro;
  let fixture: ComponentFixture<BotonesLibro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonesLibro],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonesLibro);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', 1);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
