import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupervisorLeaveComponent } from './supervisor-leave.component';

describe('SupervisorLeaveComponent', () => {
  let component: SupervisorLeaveComponent;
  let fixture: ComponentFixture<SupervisorLeaveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupervisorLeaveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupervisorLeaveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
