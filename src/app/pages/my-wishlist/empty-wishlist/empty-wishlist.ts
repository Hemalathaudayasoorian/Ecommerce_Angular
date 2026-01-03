import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'empty-wishlist',
  imports: [MatIcon,MatButton,RouterLink],
  templateUrl: './empty-wishlist.html',
  styleUrl: './empty-wishlist.css',
})
export class EmptyWishlist {}
