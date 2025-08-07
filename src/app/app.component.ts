import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'lead-generation';
   constructor(private sanitizer: DomSanitizer) { }
  reactUrl = 'http://localhost:8080/';

  safeUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.reactUrl);
}
