export const getErrorMessage = (error: unknown): string | null => {
  if (!error) {
    return null;
  }

  if (typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
    return error.message;
  }

  return 'Something went wrong';
};
