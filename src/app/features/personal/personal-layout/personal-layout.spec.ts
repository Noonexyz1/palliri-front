import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalLayout } from './personal-layout';

describe('PersonalLayout', () => {
  let component: PersonalLayout;
  let fixture: ComponentFixture<PersonalLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
