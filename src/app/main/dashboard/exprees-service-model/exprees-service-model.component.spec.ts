import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpreesServiceModelComponent } from './exprees-service-model.component';

describe('ExpreesServiceModelComponent', () => {
  let component: ExpreesServiceModelComponent;
  let fixture: ComponentFixture<ExpreesServiceModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExpreesServiceModelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpreesServiceModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
