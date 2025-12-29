import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { supervisorAuthGuard } from './supervisor-auth.guard';

describe('supervisorAuthGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => supervisorAuthGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
