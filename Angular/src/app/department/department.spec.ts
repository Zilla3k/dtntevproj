import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppDepartment } from './department';

describe('AppDepartment', () => {
  let component: AppDepartment;
  let fixture: ComponentFixture<AppDepartment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppDepartment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppDepartment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
