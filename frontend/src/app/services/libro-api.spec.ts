import { TestBed } from '@angular/core/testing';
import { LibroApi } from './libro-api';

describe('LibroApi', () => {
  let service: LibroApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibroApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
