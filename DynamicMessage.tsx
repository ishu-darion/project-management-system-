// app/login/components/DynamicMessage.tsx
import React from 'react';

// Simulate another slow data fetch for a dynamic message
async function getDynamicMessage() {
  await new Promise(resolve => setTimeout(resolve, 2500)); // Simulate 2.5 seconds delay
  return "New user? Sign up now and start managing your projects efficiently!";
}

export default async function DynamicMessage() {
  const message = await getDynamicMessage();

  return (
    <div className="text-center text-sm text-gray-600 mt-4">
      <p>{message}</p>
      <a href="/signup" className="font-medium text-blue-600 hover:text-blue-500">Create an account</a>
    </div>
  );
}