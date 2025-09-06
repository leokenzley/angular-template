import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { LayoutService } from '../../../service/layout.service';
import { KeycloakService } from '@/security/keycloak.service';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { AppConfigurator } from '../../app.configurator';
import { TemplateSettingsService } from '@/storage/template-setting/template.settings.service';

@Component({
    selector: 'custom-topbar',
    standalone: true,
    providers: [ConfirmPopupModule],
    imports: [RouterModule, CommonModule, StyleClassModule, AppConfigurator, DialogModule, ButtonModule],
    templateUrl: './custom-topbar.html',
    styleUrls: ['./custom-topbar.scss']
})
export class CustomTopbar {

items!: MenuItem[];
    displayConfirmation: boolean = false;
    display = false
    constructor(
        public layoutService: LayoutService, 
        private _keycloakService: KeycloakService, 
        private _templateSettingsService: TemplateSettingsService) {}

    toggleDarkMode() {
        this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }

    openConfirmation() {
        this.displayConfirmation = true;
    }

    logoutConfirmation() {
       this._keycloakService.logout();
    }


    close() {
        this.display = false;
    }

    cancelLogoutConfirmation(){
        this.displayConfirmation = false;
    }

    isDarkMode(): boolean{
        return this._templateSettingsService.getDarkModeTheme();
    }
}
