import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AddWordForm } from './AddWordForm';

describe('AddWordForm', () => {
  it('calls onAdd with trimmed values and resets the form', async () => {
    const user = userEvent.setup();
    const handleAdd = vi.fn();
    render(<AddWordForm onAdd={handleAdd} />);

    await user.type(screen.getByLabelText('Palabra en español'), '  la cuenta  ');
    await user.type(screen.getByLabelText('Significado en inglés'), '  the bill  ');
    await user.click(screen.getByRole('button', { name: /guardar/i }));

    expect(handleAdd).toHaveBeenCalledWith({
      es: 'la cuenta',
      en: 'the bill',
      category: 'restaurante',
      example: undefined,
    });
    expect(screen.getByLabelText('Palabra en español')).toHaveValue('');
  });

  it('does not submit when a required field is empty', async () => {
    const user = userEvent.setup();
    const handleAdd = vi.fn();
    render(<AddWordForm onAdd={handleAdd} />);

    await user.type(screen.getByLabelText('Palabra en español'), 'la cuenta');
    await user.click(screen.getByRole('button', { name: /guardar/i }));

    expect(handleAdd).not.toHaveBeenCalled();
  });
});
