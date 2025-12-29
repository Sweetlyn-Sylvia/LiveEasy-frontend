import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewParcelsComponent } from './view-parcels.component';

describe('ViewParcelsComponent', () => {
  let component: ViewParcelsComponent;
  let fixture: ComponentFixture<ViewParcelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewParcelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewParcelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
