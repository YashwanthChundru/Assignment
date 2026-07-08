import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { catchError, map, of, startWith } from 'rxjs';
import { SdwanApiService } from './core/sdwan-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private readonly api = inject(SdwanApiService);

  protected readonly backendStatus$ = this.api.getHealth().pipe(
    map(() => ({ label: 'API online', tone: 'good' as const })),
    startWith({ label: 'Connecting...', tone: 'pending' as const }),
    catchError(() => of({ label: 'API offline', tone: 'bad' as const }))
  );
}
