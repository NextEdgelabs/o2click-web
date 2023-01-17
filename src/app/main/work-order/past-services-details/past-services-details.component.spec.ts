import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastServicesDetailsComponent } from './past-services-details.component';

describe('PastServicesDetailsComponent', () => {
  let component: PastServicesDetailsComponent;
  let fixture: ComponentFixture<PastServicesDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PastServicesDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PastServicesDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
