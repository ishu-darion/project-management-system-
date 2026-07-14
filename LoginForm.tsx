// app/login/components/LoginForm.tsx
import React from 'react';

// Simulate a slow data fetch for login form configuration
async function getLoginFormConfig() {
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate 1.5 seconds delay
  return {
    authMethods: ['email/password', 'google', 'github'],
    allowGuestLogin: false,
    message: 'Please enter your credentials to continue.',
  };
}

export default async function LoginForm() {
  const config = await getLoginFormConfig();

  return (
    <form className="space-y-4">
      <p className="text-center text-gray-700">{config.message}</p>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="you@example.com"
          required
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="********"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Sign In
      </button>
      <div className="text-center text-sm">
        <a href="#" className="font-medium text-blue-600 hover:text-blue-500">Forgot your password?</a>
      </div>
      {config.authMethods.includes('google') && (
        <button
          type="button"
          className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Sign in with Google
        </button>
      )}
    </form>
  );
}