export function createCheckoutData(overrides = {}) {
    return {
        firstName: 'Test',
        lastName: 'User',
        postalCode: '12345',
        ...overrides,
    };
}