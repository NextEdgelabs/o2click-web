import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesEditDetailsComponent } from './services-edit-details.component';

describe('ServicesEditDetailsComponent', () => {
  let component: ServicesEditDetailsComponent;
  let fixture: ComponentFixture<ServicesEditDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ServicesEditDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicesEditDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
