import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupervisorParcelsComponent } from './supervisor-parcels.component';

describe('SupervisorParcelsComponent', () => {
  let component: SupervisorParcelsComponent;
  let fixture: ComponentFixture<SupervisorParcelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupervisorParcelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupervisorParcelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
