import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../utils/authManager';
import { FormField } from '../components/shared/FormField';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Alert } from '../components/shared/Alert';

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (username.trim().length < 3 || username.trim().length > 20) {
      return 'Username must be between 3 and 20 characters.';
    }
    if (password.length < 4 || password.length > 32) {
      return 'Password must be between 4 and 32 characters.';
    }
    if (password !== confirmPassword) {
      return 'Passwords do not match.';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const result = register(username.trim(), password);

      if (result.success) {
        navigate('/login');
      } else {
        setError(result.error || 'Registration failed. Please try again.');
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isFormValid =
    username.trim().length >= 3 &&
    password.length >= 4 &&
    confirmPassword.length > 0;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Create Account
          </h1>
          <p className="mt-2 text-sm text-foreground-muted">
            Sign up to start your blog journey
          </p>
        </div>

        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate>
            {error && (
              <div className="mb-4">
                <Alert
                  variant="error"
                  message={error}
                  dismissible
                  onDismiss={() => setError('')}
                />
              </div>
            )}

            <div className="space-y-4">
              <FormField
                label="Username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose a username (3-20 chars)"
                required
                disabled={loading}
              />

              <FormField
                label="Password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose a password (4-32 chars)"
                required
                disabled={loading}
              />

              <FormField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                required
                disabled={loading}
              />
            </div>

            <div className="mt-6">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={!isFormValid}
                className="w-full"
              >
                {loading ? 'Creating account…' : 'Create Account'}
              </Button>
            </div>
          </form>
        </Card>

        <p className="mt-6 text-center text-sm text-foreground-muted">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-primary-500 hover:text-primary-400 transition-colors duration-fast"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
