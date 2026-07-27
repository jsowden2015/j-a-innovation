import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BaroKiTeerWidgetComponent } from './baro-ki-teer-widget.component';

@Component({
    selector: 'app-warframe',
    standalone: true,
    imports: [
        RouterModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        BaroKiTeerWidgetComponent
    ],
    templateUrl: './warframe.component.html',
    styleUrls: ['./warframe.component.scss']
})
export class WarframeComponent {}
