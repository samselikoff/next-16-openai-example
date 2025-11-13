'use client';

import { ComponentProps } from 'react';
import { useFormStatus } from 'react-dom';

export function SaveButton(props: ComponentProps<'button'>) {
  const { pending } = useFormStatus();

  return <button {...props} data-pending={pending ? '' : undefined} />;
}
