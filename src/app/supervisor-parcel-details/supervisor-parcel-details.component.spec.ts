import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupervisorParcelDetailsComponent } from './supervisor-parcel-details.component';

describe('SupervisorParcelDetailsComponent', () => {
  let component: SupervisorParcelDetailsComponent;
  let fixture: ComponentFixture<SupervisorParcelDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupervisorParcelDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupervisorParcelDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
