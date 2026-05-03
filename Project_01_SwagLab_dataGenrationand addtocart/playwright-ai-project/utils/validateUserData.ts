export function validateUserData(data: any) {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid AI response: expected an object');
  }

  const { firstName, lastName, postalCode } = data as Record<string, any>;

  if (typeof firstName !== 'string' || typeof lastName !== 'string') {
    throw new Error('Invalid AI response: firstName and lastName must be strings');
  }

  if (typeof postalCode !== 'string' && typeof postalCode !== 'number') {
    throw new Error('Invalid AI response: postalCode must be string or number');
  }

  return {
    firstName: String(firstName).trim(),
    lastName: String(lastName).trim(),
    postalCode: String(postalCode).trim(),
  };
}
