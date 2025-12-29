import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupervisorBotComponent } from './supervisor-bot.component';

describe('SupervisorBotComponent', () => {
  let component: SupervisorBotComponent;
  let fixture: ComponentFixture<SupervisorBotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupervisorBotComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupervisorBotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
