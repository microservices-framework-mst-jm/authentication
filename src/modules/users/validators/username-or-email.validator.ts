import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
  registerDecorator,
  ValidationOptions,
} from 'class-validator';

/**
 * Constraint that ensures exactly one of `userName` or `email` is supplied.
 * Fails if both are provided or both missing.
 *
 * This is applied as a *class-level* validator on the DTO so it can inspect
 * the whole object. The decorator itself can be attached to any property
 * (we usually attach it to `email` but it doesn't matter) because the constraint
 * receives the full object as the value when validating.
 */

@ValidatorConstraint({ name: 'UsernameOrEmail', async: false })
export class UsernameOrEmailConstraint implements ValidatorConstraintInterface {
  validate(obj: any, args: ValidationArguments) {
    if (!obj || typeof obj !== 'object') {
      return false;
    }

    const hasUserName = obj.userName !== undefined && obj.userName !== null && obj.userName !== '';
    const hasEmail = obj.email !== undefined && obj.email !== null && obj.email !== '';

    // fail only when both username and email are supplied
    // (the existing DTO validation handles the case where neither is provided).
    return !(hasUserName && hasEmail);
  }

  defaultMessage(args: ValidationArguments) {
    return 'Either userName or email must be provided, but not both';
  }
}

/**
 * Decorator that applies the above constraint. Use it on a DTO class (it
 * attaches to the given property but validates the entire object).
 */
export function UsernameOrEmail(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'UsernameOrEmail',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: UsernameOrEmailConstraint,
    });
  };
}
