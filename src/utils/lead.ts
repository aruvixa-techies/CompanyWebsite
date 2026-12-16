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
  mode: 'remote';
  message: string;
}

/**
 * Submits enquiry leads to the configured endpoint (Web3Forms, Formspree,
 * or Google Apps Script Web App for Google Sheets), automatically attaching
 * captured UTM parameters and page context.
 */
export async function sendLead(payload: LeadPayload): Promise<LeadResult> {
  const endpoint = COMPANY.leadEndpoint.trim();
  if (!endpoint) {
    throw new Error('Lead submission endpoint is not configured.');
  }

  const isWeb3Forms = new URL(endpoint).hostname === 'api.web3forms.com';
  if (isWeb3Forms && !COMPANY.web3formsAccessKey) {
    throw new Error('Web3Forms access key is not configured.');
  }

  const utm: UtmParams = getStoredUtmParams();
  const enrichedPayload = {
    ...payload,
    ...utm,
    sourcePage: payload.sourcePage ?? (typeof window !== 'undefined' ? window.location.pathname : '/'),
    submittedAt: new Date().toISOString(),
    companyRecipient: COMPANY.email,
    ...(isWeb3Forms
      ? {
          access_key: COMPANY.web3formsAccessKey,
          from_name: COMPANY.name,
          replyto: payload.email.trim(),
          subject: 'New Website Enquiry',
        }
      : {}),
  };

  const headers: HeadersInit = { Accept: 'application/json' };
  let body: BodyInit;

  if (isWeb3Forms) {
    const formData = new FormData();
    for (const [key, value] of Object.entries(enrichedPayload)) {
      if (typeof value === 'string') {
        formData.append(key, value);
      }
    }
    body = formData;
  } else {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(enrichedPayload);
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body,
  });

  if (!response.ok) {
    throw new Error(`Lead submission failed (${response.status})`);
  }

  if (isWeb3Forms) {
    const result: unknown = await response.json();
    if (
      typeof result !== 'object' ||
      result === null ||
      !('success' in result) ||
      result.success !== true
    ) {
      throw new Error('Web3Forms did not accept the enquiry.');
    }
  }

  return {
    ok: true,
    mode: 'remote',
    message: 'Thank you! Our team will get back to you within 24 hours.',
  };
}
