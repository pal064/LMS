import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * LmsValidators — reusable, composable validator functions.
 * Each validator is a pure function: no side effects, easy to test.
 */
export class LmsValidators {

  /**
   * Validates that a technology name contains only letters, numbers, spaces, dots and hyphens.
   */
  static technologyName(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const valid = /^[a-zA-Z0-9 .\-+#]+$/.test(control.value.trim());
      return valid ? null : { invalidTechnologyName: { value: control.value } };
    };
  }

  /**
   * Validates minimum string length after trimming whitespace.
   */
  static minLengthTrimmed(minLength: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const trimmed = control.value.toString().trim();
      if (trimmed.length < minLength) {
        return { minLengthTrimmed: { requiredLength: minLength, actualLength: trimmed.length } };
      }
      return null;
    };
  }

  /**
   * Validates that a duration value is a positive number.
   */
  static positiveDuration(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value === null || control.value === '') return null;
      const num = Number(control.value);
      if (isNaN(num) || num <= 0) {
        return { positiveDuration: { value: control.value } };
      }
      return null;
    };
  }

  /**
   * Validates that min duration is less than max duration in a group.
   */
  static durationRangeValid(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const min = control.get('minDuration')?.value;
      const max = control.get('maxDuration')?.value;
      if (min !== null && max !== null && min !== '' && max !== '') {
        if (Number(min) >= Number(max)) {
          return { durationRangeInvalid: { min, max } };
        }
      }
      return null;
    };
  }

  /**
   * Validates that a course name is unique (accepts an array of existing names).
   */
  static uniqueCourseName(existingNames: string[]): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const isDuplicate = existingNames.some(
        name => name.toLowerCase().trim() === control.value.toLowerCase().trim()
      );
      return isDuplicate ? { duplicateCourseName: { value: control.value } } : null;
    };
  }

  /**
   * Validates that a rating is between 0 and 5.
   */
  static validRating(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value === null || control.value === '') return null;
      const rating = Number(control.value);
      if (isNaN(rating) || rating < 0 || rating > 5) {
        return { invalidRating: { value: control.value } };
      }
      return null;
    };
  }
}
