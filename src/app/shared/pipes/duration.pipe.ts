import { Pipe, PipeTransform } from '@angular/core';

/**
 * DurationPipe — transforms numeric hours into human-readable duration string.
 * Single Responsibility: formatting only.
 */
@Pipe({ name: 'duration', standalone: true })
export class DurationPipe implements PipeTransform {
  transform(hours: number): string {
    if (hours === null || hours === undefined || isNaN(hours)) return '—';
    if (hours < 1) {
      const minutes = Math.round(hours * 60);
      return `${minutes} min`;
    }
    if (hours < 2) return `${hours} hr`;
    return `${hours} hrs`;
  }
}
