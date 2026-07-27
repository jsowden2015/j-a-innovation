import {
    Component,
    DestroyRef,
    HostBinding,
    computed,
    inject,
    input,
    signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { getBaroSnapshot } from './baro-ki-teer.snapshot';

@Component({
    selector: 'app-baro-ki-teer-widget',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './baro-ki-teer-widget.component.html',
    styleUrls: ['./baro-ki-teer-widget.component.scss']
})
export class BaroKiTeerWidgetComponent {
    readonly variant = input<'compact' | 'panel'>('panel');

    private readonly destroyRef = inject(DestroyRef);
    private readonly nowTick = signal(Date.now());

    readonly snapshot = computed(() => {
        this.nowTick();
        return getBaroSnapshot(Date.now());
    });

    @HostBinding('class')
    get hostClasses(): string {
        return `baro-host baro-host--${this.variant()}`;
    }

    constructor() {
        interval(1000)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => {
                this.nowTick.set(Date.now());
            });
    }

    formatArrivalLocal(d: Date): string {
        return d.toLocaleString(undefined, {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZoneName: 'short'
        });
    }
}
