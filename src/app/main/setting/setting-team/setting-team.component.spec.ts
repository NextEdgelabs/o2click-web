import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingTeamComponent } from './setting-team.component';

describe('SettingTeamComponent', () => {
  let component: SettingTeamComponent;
  let fixture: ComponentFixture<SettingTeamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SettingTeamComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
