import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateIndividualReportComponent } from './generate-individual-report.component';

describe('GenerateIndividualReportComponent', () => {
  let component: GenerateIndividualReportComponent;
  let fixture: ComponentFixture<GenerateIndividualReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenerateIndividualReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerateIndividualReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
