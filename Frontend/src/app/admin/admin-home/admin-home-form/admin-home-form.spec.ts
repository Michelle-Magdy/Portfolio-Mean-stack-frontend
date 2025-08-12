import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminHomeForm } from './admin-home-form';

describe('AdminHomeForm', () => {
  let component: AdminHomeForm;
  let fixture: ComponentFixture<AdminHomeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHomeForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminHomeForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
