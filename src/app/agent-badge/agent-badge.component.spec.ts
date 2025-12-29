import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentBadgeComponent } from './agent-badge.component';

describe('AgentBadgeComponent', () => {
  let component: AgentBadgeComponent;
  let fixture: ComponentFixture<AgentBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentBadgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
