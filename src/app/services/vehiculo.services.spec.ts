import { TestBed } from '@angular/core/testing';

import { VehiculoServices } from './vehiculo.services';

describe('VehiculoServices', () => {
  let service: VehiculoServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VehiculoServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
