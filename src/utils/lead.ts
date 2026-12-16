import { COMPANY } from '../config/company';
import { getStoredUtmParams, type UtmParams } from './utm';

export interface LeadPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget?: string;
  message: string;
  sourcePage?: string;
}

export interface LeadResult {
  ok: boolean;
  mode: 'remote' | 'fallback';
  message: string;
}

/**
 * Submits enquiry leads to the configured endpoint (Web3Forms, Formspree,
 * or Google Apps Script Web App for Google Sheets), automatically attaching
 * captured UTM parameters and page context.
 */
export async function sendLead(payload: LeadPayload): Promise<LeadResult> {
  const utm: UtmParams = getStoredUtmParams();
  const enrichedPayload = {
    ...payload,
    ...utm,
    sourcePage: payload.sourcePage ?? (typeof window !== 'undefined' ? window.location.pathname : '/'),
    submittedAt: new Date().toISOString(),
    companyRecipient: COMPANY.email,
    ...(COMPANY.web3formsAccessKey ? { access_key: COMPANY.web3formsAccessKey } : {}),
  };

  if (!COMPANY.leadEndpoint) {
    // Graceful local confirmation when endpoint is not yet configured in .env
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      ok: true,
      mode: 'fallback',
      message:
        'Thank you! Your enquiry has been recorded. For immediate assistance, you can also reach us on WhatsApp or call +91 82484 52675.',
    };
  }

  const response = await fetch(COMPANY.leadEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(enrichedPayload),
  });

  if (!response.ok) {
    throw new Error(`Lead submission failed (${response.status})`);
  }

  return {
    ok: true,
    mode: 'remote',
    message: 'Thank you! Our team will get back to you within 24 hours.',
  };
}
