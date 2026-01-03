import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignInDialogue } from './sign-in-dialogue';

describe('SignInDialogue', () => {
  let component: SignInDialogue;
  let fixture: ComponentFixture<SignInDialogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignInDialogue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignInDialogue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
