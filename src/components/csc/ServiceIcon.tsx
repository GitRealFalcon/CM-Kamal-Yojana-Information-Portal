import {
  Briefcase,
  CreditCard,
  FileCheck,
  FileText,
  Fingerprint,
  Globe,
  GraduationCap,
  HandHeart,
  HeartPulse,
  IdCard,
  Landmark,
  Printer,
  Wallet,
  Zap,
} from 'lucide-react';

interface ServiceIconProps {
  name: string;
  className?: string;
}

export function ServiceIcon({ name, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (name) {
    case 'CreditCard':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'Fingerprint':
      return <Fingerprint className={className} aria-hidden="true" />;
    case 'IdCard':
      return <IdCard className={className} aria-hidden="true" />;
    case 'Landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'HeartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'HandHeart':
      return <HandHeart className={className} aria-hidden="true" />;
    case 'FileCheck':
      return <FileCheck className={className} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'GraduationCap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'Wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'Zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'Printer':
      return <Printer className={className} aria-hidden="true" />;
    default:
      return <FileText className={className} aria-hidden="true" />;
  }
}
