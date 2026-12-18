import { TestBed } from '@angular/core/testing';
import { SocioApi } from './socio-api';

describe('SocioApi', () => {
  let service: SocioApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SocioApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
