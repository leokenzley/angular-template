import { LayoutService } from '@/layout/service/layout.service';
import { Component, OnInit, Renderer2, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ToastModule } from 'primeng/toast';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule, ToastModule],
    template: `<router-outlet></router-outlet>`
})
export class AppComponent implements OnInit {
    layoutService: LayoutService = inject(LayoutService);
    constructor(
        private router: Router,
        private renderer: Renderer2) { }

    ngOnInit() {
        this.router.events.subscribe(() => {
            const url = this.router.url.split('/')[1]; // pega 'itau' ou 'santander'
            this.setTheme(url);
        });

    }

    setTheme(client: string) {
        console.log('Setting theme for:', client);
        if (client === 'itau') {
            this.layoutService.layoutConfig.update((state) => ({ ...state, primary: "sky" }));
        }
    }
}
