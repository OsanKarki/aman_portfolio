import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

/**
 * Label + input + error message.
 *
 * MUST stay a forwardRef component. It's used as
 * `<FormField {...register('firstName')} />`, and react-hook-form's register()
 * returns a `ref` among its props. React pulls `ref` out of JSX and hands it to
 * the component rather than leaving it in props — so a plain function component
 * silently drops it, react-hook-form never sees the input node, and every field
 * validates as `undefined` no matter what the user types.
 */
const FormField = React.forwardRef(function FormField(
  { label, error, required, children, id, ...props },
  ref
) {
  const generatedId = React.useId();
  const fieldId = id ?? `${props.name ?? 'field'}-${generatedId}`;

  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor={fieldId} className="text-sm font-medium">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
      )}

      {children || (
        <Input
          {...props}
          id={fieldId}
          ref={ref}
          aria-invalid={error ? 'true' : undefined}
          className="bg-input text-foreground"
        />
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
});

export default FormField;
