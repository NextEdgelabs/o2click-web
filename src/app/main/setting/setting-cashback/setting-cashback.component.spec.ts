import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingCashbackComponent } from './setting-cashback.component';

describe('SettingCashbackComponent', () => {
  let component: SettingCashbackComponent;
  let fixture: ComponentFixture<SettingCashbackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SettingCashbackComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingCashbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
