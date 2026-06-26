import { useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { login } from '../utils/authManager';
import { FormField } from '../components/shared/FormField';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Alert } from '../components/shared/Alert';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = login(username, password);

      if (result.success) {
        onLogin(result.user);
      } else {
        setError(result.error || 'Login failed. Please try again.');
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-foreground-muted">
            Sign in to your account to continue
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
                placeholder="Enter your username"
                required
                disabled={loading}
              />

              <FormField
                label="Password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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
                disabled={!username.trim() || !password.trim()}
                className="w-full"
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </Button>
            </div>

            <div className="mt-4 rounded-lg bg-surface-raised/60 border border-border/40 px-4 py-3 text-center">
              <p className="text-xs text-foreground-muted">
                <span className="font-semibold text-foreground">Demo:</span>{' '}
                admin / admin
              </p>
            </div>
          </form>
        </Card>

        <p className="mt-6 text-center text-sm text-foreground-muted">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-primary-500 hover:text-primary-400 transition-colors duration-fast"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

Login.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default Login;
