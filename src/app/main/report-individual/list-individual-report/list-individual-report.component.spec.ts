import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListIndividualReportComponent } from './list-individual-report.component';

describe('ListIndividualReportComponent', () => {
  let component: ListIndividualReportComponent;
  let fixture: ComponentFixture<ListIndividualReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListIndividualReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListIndividualReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
