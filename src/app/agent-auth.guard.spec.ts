import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AgentAuthGuard } from './agent-auth.guard';

describe('AgentAuthGuard', () => {
  let guard: AgentAuthGuard;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
   
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        AgentAuthGuard,
        { provide: Router, useValue: routerSpy }
      ]
    });

    guard = TestBed.inject(AgentAuthGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should allow activation if agentID exists in localStorage', () => {
    localStorage.setItem('agentID', '123');
    expect(guard.canActivate()).toBeTrue();
    localStorage.removeItem('agentID');
  });

  it('should navigate to /login if agentID does not exist', () => {
    expect(guard.canActivate()).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });
});
