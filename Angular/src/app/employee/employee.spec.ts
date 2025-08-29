import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppEmployee } from './employee';

describe('AppEmployee', () => {
  let component: AppEmployee;
  let fixture: ComponentFixture<AppEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppEmployee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppEmployee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
