import { Pipe, PipeTransform } from '@angular/core';
import { ScoreEnum } from '../domain';

@Pipe({
  name: 'scoreFullName'
})
export class ScoreFullNamePipe implements PipeTransform {

  private readonly scoreMap: Record<ScoreEnum, string> = {
    [ScoreEnum.INSUFFICIENT]: 'Insufficient',
    [ScoreEnum.SUFFICIENT]: 'Sufficient',
    [ScoreEnum.GOOD]: 'Good',
    [ScoreEnum.EXCELLENT]: 'Excellent',
  };

  /**
* Transforms a numeric ScoreEnum value into its full, human-readable grade name.
* @param value The numeric value (0, 1, 2, 3).
* @returns The full name (Insufficient, Sufficient, etc.) or an empty string.
*/
  transform(value: number | undefined | null): string {
    if (value === undefined || value === null) {
      return '';
    }


    const scoreKey = value as ScoreEnum;
    const fullName = this.scoreMap[scoreKey];
    return fullName || '';
  }

}
