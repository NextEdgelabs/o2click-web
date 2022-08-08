import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResponseUploadFileComponent } from './response-upload-file.component';

describe('ResponseUploadFileComponent', () => {
  let component: ResponseUploadFileComponent;
  let fixture: ComponentFixture<ResponseUploadFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResponseUploadFileComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResponseUploadFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
