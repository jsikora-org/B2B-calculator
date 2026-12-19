import { Component } from '@angular/core';

interface FooterApp {
  url: string;
  label: string;
  icon: string;
  /** Ta aplikacja — link zostaje w tej samej karcie także lokalnie/na innej domenie. */
  self?: boolean;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: false
})
export class FooterComponent {

  // Rok w stopce liczony dynamicznie, żeby copyright nie wymagał ręcznej
  // aktualizacji co roku (poprzednio zapisany na sztywno w szablonie).
  readonly currentYear = new Date().getFullYear();

  readonly apps: readonly FooterApp[] = [
    { url: 'https://cutter.jsikora.uk/', label: 'Cutting optimizer', icon: 'straighten' },
    { url: 'https://b2b.jsikora.uk/', label: 'B2B Calculator', icon: 'payments', self: true },
    { url: 'https://holidays.jsikora.uk/', label: 'Holiday Optimizer', icon: 'flight_takeoff' },
    { url: 'https://proporcje.jsikora.uk/', label: 'Kalkulator proporcji', icon: 'calculate' },
    { url: 'https://conficast.cc/', label: 'Conficast', icon: 'podcasts' },
  ];

  /** Link do strony, na której jesteśmy, otwiera się w tej samej karcie (pozostałe w nowej). */
  isCurrent(app: FooterApp): boolean {
    return app.self === true || new URL(app.url).hostname === location.hostname;
  }
}
