import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminContactus } from './admin-contactus';

describe('AdminContactus', () => {
  let component: AdminContactus;
  let fixture: ComponentFixture<AdminContactus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminContactus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminContactus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
