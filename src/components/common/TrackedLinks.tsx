'use client';

import React from 'react';
import { dispatchOpenContactModal, logCallClick } from '@/lib/leadCapture';

interface TrackedPhoneLinkProps {
  href: string;
  triggerSource: string;
  className?: string;
  children: React.ReactNode;
}

export function TrackedPhoneLink({ href, triggerSource, className = '', children }: TrackedPhoneLinkProps) {
  return (
    <a
      href={href}
      onClick={() => logCallClick(triggerSource)}
      className={className}
    >
      {children}
    </a>
  );
}

interface TrackedEmailLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export function TrackedEmailLink({ href, className = '', children }: TrackedEmailLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        dispatchOpenContactModal('email');
      }}
      className={className}
    >
      {children}
    </a>
  );
}
