import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillTech } from './skill-tech';

describe('SkillTech', () => {
  let component: SkillTech;
  let fixture: ComponentFixture<SkillTech>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillTech]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillTech);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
