import { Suspense } from 'react';
import LoginForm from './components/LoginForm';
import DynamicMessage from './components/DynamicMessage';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <header className="w-full max-w-md text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Welcome Back!</h1>
        <p className="text-gray-600">Sign in to your project management system.</p>
      </header>

      <main className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 space-y-6">
        {/* Granular streaming for the login form */}
        <Suspense fallback={<LoginFormSkeleton />}>
          <LoginForm />
        </Suspense>

        {/* Another granular streaming for a dynamic message or feature */}
        <Suspense fallback={<DynamicMessageSkeleton />}>
          <DynamicMessage />
        </Suspense>
      </main>

      <footer className="w-full max-w-md text-center mt-8 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Project Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Skeleton UI for the login form while it's loading
function LoginFormSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-5 bg-gray-200 rounded w-3/4 mx-auto"></div> {/* Message */}
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-1/4"></div> {/* Email Label */}
        <div className="h-10 bg-gray-200 rounded w-full"></div> {/* Email Input */}
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-1/4"></div> {/* Password Label */}
        <div className="h-10 bg-gray-200 rounded w-full"></div> {/* Password Input */}
      </div>
      <div className="h-10 bg-blue-300 rounded w-full"></div> {/* Sign In Button */}
      <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto"></div> {/* Forgot Password Link */}
      <div className="h-10 bg-gray-200 rounded w-full"></div> {/* Google Button */}
    </div>
  );
}

// Skeleton UI for the dynamic message while it's loading
function DynamicMessageSkeleton() {
  return (
    <div className="animate-pulse space-y-2 mt-6">
      <div className="h-4 bg-gray-200 rounded w-full"></div> {/* Message text */}
      <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto"></div> {/* Link */}
    </div>
  );
}