// src/pages/LoginPage.tsx

const LoginPage = () => {
  // The backend URL. Use an environment variable for this in a real app.
  const API_URL = 'http://localhost:3001';

  return (
    <div className="h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="p-8 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Login</h1>

        {/* ✅ Point to the full backend URL */}
        <a href={`${API_URL}/auth/google`} className="block bg-red-500 hover:bg-red-600 py-2 px-4 rounded mb-2 text-center transition-colors">
          Continue with Google
        </a>

        {/* ✅ Point to the full backend URL */}
        <a href={`${API_URL}/auth/facebook`} className="block bg-blue-600 hover:bg-blue-700 py-2 px-4 rounded text-center transition-colors">
          Continue with Facebook
        </a>
      </div>
    </div>
  );
};

export default LoginPage;