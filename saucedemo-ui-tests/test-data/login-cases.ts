export const INVALID_CASES = [
    { name: 'Locked out user', username: 'locked_out_user', password: 'secret_sauce', error: 'locked out' },
    { name: 'Wrong password', username: 'standard_user', password: 'wrong_password', error: 'do not match' },
    { name: 'Empty username', username: '', password: 'secret_sauce', error: 'Username is required' },
    { name: 'Empty password', username: 'standard_user', password: '', error: 'Password is required' },
];