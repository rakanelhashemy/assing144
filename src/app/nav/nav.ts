import { Component } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from "@angular/router";

@Component({
  selector: 'app-nav',
  imports: [RouterLinkActive, RouterLinkWithHref],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {

}
