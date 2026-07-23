const endpoint = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL;

export const isSheetsConfigured = Boolean(endpoint);

export const sendWishToGoogleSheets = async ({ name, email, message }) => {
  if (!endpoint) {
    throw new Error('Missing VITE_GOOGLE_SHEETS_WEB_APP_URL');
  }

  await fetch(endpoint, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify({
      name,
      email,
      message,
      page: window.location.href,
      userAgent: navigator.userAgent
    })
  });

  return { ok: true };
};
