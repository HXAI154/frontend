import { useState } from 'react';
import { useAuth } from '../Authcontext';
import MetaTag from '../utils/meta';

const AuthPage = () => {
  const { login, register, logout, user, loggedIn, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  if (loading) return <div>Loading...</div>;

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password);
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Authentication failed');
    }
  };

  return (
    <>
      <MetaTag title={isLogin ? "Login" : "Register"} />
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        {!loggedIn ? (
          <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6">{isLogin ? 'Login' : 'Register'}</h2>
            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full p-2 mb-4 border border-gray-300 rounded"
                  required
                />
              )}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-2 mb-4 border border-gray-300 rounded"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full p-2 mb-4 border border-gray-300 rounded"
                required
              />
              {error && <div className="text-red-500 mb-2">{error}</div>}
              <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full">
                {isLogin ? 'Login' : 'Register'}
              </button>
            </form>
            <button
              className="mt-4 text-blue-500 underline"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 rounded shadow-md w-full max-w-md text-center">
            <h2 className="text-2xl font-bold mb-6">Welcome, {user?.name}</h2>
            <button onClick={logout} className="bg-red-500 text-white p-2 rounded">
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default AuthPage;
