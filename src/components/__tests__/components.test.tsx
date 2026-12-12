import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { VerificationBadge } from '../VerificationBadge';
import { FaqAccordion } from '../FaqAccordion';
import { EligibilityChecker } from '../EligibilityChecker';

describe('VerificationBadge', () => {
  it('renders localized Hindi and English labels', () => {
    const { rerender } = render(<VerificationBadge status="reported" language="hi" />);
    expect(screen.getByText('मीडिया रिपोर्ट के अनुसार')).toBeInTheDocument();

    rerender(<VerificationBadge status="verified" language="en" />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
  });
});

describe('FaqAccordion', () => {
  it('toggles FAQ answer visibility on click', () => {
    render(
      <FaqAccordion
        language="en"
        items={[
          {
            id: 'q1',
            language: 'en',
            question: 'First question?',
            answer: 'First answer text.',
            verificationStatus: 'verified',
          },
          {
            id: 'q2',
            language: 'en',
            question: 'Second question?',
            answer: 'Second answer text.',
            verificationStatus: 'reported',
          },
        ]}
      />,
    );

    expect(screen.getByText('First answer text.')).toBeInTheDocument();
    expect(screen.queryByText('Second answer text.')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Second question?' }));
    expect(screen.getByText('Second answer text.')).toBeInTheDocument();
  });
});

describe('EligibilityChecker', () => {
  it('displays disclaimer and never asks for Aadhaar or OTP', () => {
    render(<EligibilityChecker language="en" />);

    expect(screen.queryByLabelText(/aadhaar/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/otp/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('radio', { name: 'Yes' })[0]);
    fireEvent.click(screen.getAllByRole('radio', { name: 'Yes' })[1]);
    fireEvent.click(screen.getByRole('radio', { name: '18 to 60 years' }));
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'self_employed_shg' } });

    fireEvent.click(screen.getByRole('button', { name: 'Check preliminary result' }));
    expect(screen.getByText('Appears potentially eligible')).toBeInTheDocument();
    expect(
      screen.getByText(/not an official eligibility decision/i),
    ).toBeInTheDocument();
  });
});
