import React from 'react';
import { SignIn } from '@clerk/clerk-react';

const Login = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <SignIn
        path="/login"
        signUpUrl="/login"
        appearance={{
          elements: {
            card: "bg-white rounded-2xl shadow-lg p-6",
          },
        }}
      />
    </div>
  );
};

export default Login;
