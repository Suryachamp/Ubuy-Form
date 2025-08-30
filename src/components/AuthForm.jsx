import React, { useState } from 'react';
import Input from './Input';
import PasswordInput from './PasswordInput';
import Button from './Button';
import Toggle from './Toggle';
import SocialLogin from './SocialLogin';
import ReCaptcha from './ReCaptcha';

const AuthForm = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [authMethod, setAuthMethod] = useState('password');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    otp: '',
    mailingList: false,
    recaptcha: null
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isLoginForm && !formData.recaptcha) {
      return;
    }
    
    if (activeTab === 'login') {
      console.log('Login attempt:', { email: formData.email, [authMethod]: formData[authMethod] });
    } else {
      console.log('Signup attempt:', formData);
    }
  };

  const isLoginForm = activeTab === 'login';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white/80 backdrop-blur-sm dark:bg-gray-800/90 rounded-3xl shadow-2xl p-8 border border-blue-100/50 dark:border-gray-700">
          
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <a 
                href="https://www.ubuy.co.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center">
                  <span className="text-gray-800 dark:text-gray-200 font-bold text-3xl mr-1">U</span>
                  <div className="bg-orange-500 text-white font-bold text-3xl px-2 py-1 rounded">
                    buy
                  </div>
                </div>
              </a>
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400 mb-3">
              Welcome Back
            </h2>
            <p className="text-blue-600 dark:text-blue-400 text-lg">
              Sign in to your account or create a new one
            </p>
          </div>

          <div className="flex bg-blue-100/70 dark:bg-gray-700 rounded-2xl p-1.5 mb-8">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 ${
                activeTab === 'login'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-white'
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 ${
                activeTab === 'signup'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <Input
              label="Email Address"
              type="email"
              placeholder="Email Address *"
              required
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />

            <div className="space-y-4">
              <Toggle
                options={[
                  { value: 'password', label: 'Password' },
                  { value: 'otp', label: 'OTP' }
                ]}
                activeOption={authMethod}
                onToggle={setAuthMethod}
              />

              {authMethod === 'password' ? (
                <PasswordInput
                  label="Password"
                  placeholder="Password *"
                  required
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
              ) : (
                <div className="space-y-2">
                  <Input
                    label="OTP"
                    type="text"
                    placeholder="OTP *"
                    required
                    value={formData.otp}
                    onChange={(e) => handleInputChange('otp', e.target.value)}
                  />
                  <div className="text-right">
                    <button
                      type="button"
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                    >
                      Get OTP?
                    </button>
                  </div>
                </div>
              )}

              {isLoginForm && (
                <div className="text-right">
                  <button
                    type="button"
                    className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium hover:underline"
                  >
                    Forgot Your Password?
                  </button>
                </div>
              )}

              {!isLoginForm && (
                <div className="space-y-4">
                  <label className="flex items-center space-x-3 cursor-pointer group hover:bg-blue-50 dark:hover:bg-blue-900/20 p-3 rounded-xl transition-all duration-300">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-blue-300 dark:border-blue-600 rounded bg-white dark:bg-gray-700 flex-shrink-0"
                      checked={formData.mailingList}
                      onChange={(e) => handleInputChange('mailingList', e.target.checked)}
                    />
                    <span className="text-sm text-blue-700 dark:text-blue-300 group-hover:text-blue-800 dark:group-hover:text-blue-200">
                      Join Our Mailing List- Get updates on Rollbacks, special pricing, hot new items, gift ideas and more.
                    </span>
                  </label>

                  <ReCaptcha
                    onChange={(value) => handleInputChange('recaptcha', value)}
                    error={!formData.recaptcha && formData.email && formData.password ? 'Please complete the reCAPTCHA' : ''}
                  />
                </div>
              )}

              <Button type="submit" className="w-full">
                {isLoginForm ? 'Login' : 'Register'}
              </Button>

              {!isLoginForm && (
                <p className="text-center text-sm text-blue-600 dark:text-blue-400">
                  By continuing, you agree to Ubuy's{' '}
                  <button 
                    type="button" 
                    className="text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 underline"
                  >
                    Terms and Conditions
                  </button>
                </p>
              )}
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-blue-200 dark:border-blue-700">
            <SocialLogin />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
  