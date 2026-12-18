import { TestBed } from '@angular/core/testing';
import { PrestamoApi } from './prestamo-api';

describe('PrestamoApi', () => {
  let service: PrestamoApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrestamoApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
