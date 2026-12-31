import { isTestEnvironment } from './environment';

// Sends form data to a Google Apps Script. On TEST and STAGE nothing is sent,
// so trial submissions never mix with real bookings, messages or applications.
export const submitForm = async (url: string, data: unknown): Promise<void> => {
  if (isTestEnvironment) {
    console.info('Test environment: form submission was not sent.');
    return;
  }

  await fetch(url, {
    method: 'POST',
    mode: 'no-cors', // the response can't be read, so success is assumed
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(data),
  });
};
