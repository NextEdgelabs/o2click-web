import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectWithdrawalAmountComponent } from './select-withdrawal-amount.component';

describe('SelectWithdrawalAmountComponent', () => {
  let component: SelectWithdrawalAmountComponent;
  let fixture: ComponentFixture<SelectWithdrawalAmountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectWithdrawalAmountComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectWithdrawalAmountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
