import { Component, inject } from '@angular/core';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialogClose } from '@angular/material/dialog';
import { NonNullableFormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-sign-in-dialogue',
  imports: [MatButtonModule, MatIconButton, MatIcon, MatDialogClose],
  templateUrl: './sign-in-dialogue.html',
  styleUrl: './sign-in-dialogue.css',
})
export class SignInDialogue {
  fb = inject(NonNullableFormBuilder);

  signInForm = this.fb.group({
    email: ['daniella@gmail.com', Validators.required],
    password: ['Danu@123', Validators.required],
  });
}
