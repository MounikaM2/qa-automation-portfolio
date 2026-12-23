export const checkoutValidationCases = [
    { field: 'first name', overrides: { firstName: '' }, error: 'Error: First Name is required' },
    { field: 'last name', overrides: { lastName: '' }, error: 'Error: Last Name is required' },
    { field: 'postal code', overrides: { postalCode: '' }, error: 'Error: Postal Code is required' },
];