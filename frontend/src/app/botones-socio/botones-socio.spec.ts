import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonesSocio } from './botones-socio';

describe('BotonesSocio', () => {
  let component: BotonesSocio;
  let fixture: ComponentFixture<BotonesSocio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonesSocio],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonesSocio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
