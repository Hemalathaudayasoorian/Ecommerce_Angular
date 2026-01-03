import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignUpDialogue } from './sign-up-dialogue';

describe('SignUpDialogue', () => {
  let component: SignUpDialogue;
  let fixture: ComponentFixture<SignUpDialogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUpDialogue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignUpDialogue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
