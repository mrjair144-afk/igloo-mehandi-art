const MESSAGES = {
  'permission-denied': 'Permission denied. Check the existing Firebase admin account and Firestore rules.',
  'auth/unauthenticated': 'Your sign-in expired. Sign out and sign in again.',
  unavailable: 'Network problem. Check your connection and try again.',
};

export const adminError = (error) => {
  const message = String(error?.message ?? '');
  const status = String(error?.statusCode ?? error?.status ?? '');

  if (status === '403' || /row-level security|not authorized|permission denied/i.test(message)) {
    return 'Supabase Storage denied this action. Secure administrator upload/delete permission has not been configured yet.';
  }

  if (error?.code === 'storage/unknown' || error?.code?.startsWith?.('storage/')) {
    return 'An old Firebase Storage request is still running. Restart the Vite server and rebuild the latest source code.';
  }

  return MESSAGES[error?.code] ?? message ?? 'Something went wrong. Please try again.';
};
