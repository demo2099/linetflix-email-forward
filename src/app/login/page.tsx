'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      // 保存令牌到 localStorage
      localStorage.setItem('auth_token', data.token);
      
      // 重定向到仪表板
      router.push('/dashboard');
    } catch (err) {
      setError('Network error. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-root min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 flex items-center justify-center px-4 py-6 sm:py-8">
      <div className="login-shell w-full max-w-md">
        <div className="login-card bg-white/98 rounded-2xl shadow-2xl overflow-hidden border border-white/40">
          {/* Header */}
          <div className="login-header">
            <div className="login-brand">
              <span className="login-brand-mark" aria-hidden>N</span>
              <div className="login-brand-text">
                <h1 className="login-title">
                  <span className="login-title-brand">netflix</span>
                  <span className="login-title-main">邮件验证中心</span>
                </h1>
                <p className="login-subtitle">验证码实时接收与查看</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="login-form p-5 sm:p-6 space-y-4">
            <div className="login-field">
              <label htmlFor="password" className="login-label block text-sm font-medium text-gray-700 mb-2">
                密码
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="输入访问密码"
                className="login-input w-full h-12 px-4 text-base text-slate-900 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                disabled={isLoading}
                required
              />
            </div>

            {error && (
              <div className="login-error bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="login-btn w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-xl transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '验证中...' : '登 录'}
            </button>
          </form>

          {/* Footer */}
          <div className="login-footer bg-gray-50 px-5 py-4 sm:px-6 border-t border-gray-200">
            <p className="login-footnote text-xs text-gray-600 text-center">
              验证码邮件过期后自动删除（默认 30 分钟）
            </p>
          </div>
        </div>
      </div>
      <style jsx>{`
        .login-root {
          min-height: 100vh;
          background: linear-gradient(140deg, #0f172a 0%, #111827 55%, #172554 100%);
          padding: 24px 16px;
        }
        .login-shell {
          width: 100%;
          max-width: 420px;
          margin: 0 auto;
        }
        .login-card {
          background: #fff;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 18px 50px rgba(15, 23, 42, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }
        .login-header {
          background: linear-gradient(180deg, #141414 0%, #1a1a1a 100%);
          padding: 26px 22px 24px;
          border-bottom: 3px solid #e50914;
        }
        .login-brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .login-brand-mark {
          flex-shrink: 0;
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: #e50914;
          color: #fff;
          font-size: 28px;
          font-weight: 900;
          font-family: "Arial Black", Impact, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          box-shadow: 0 4px 14px rgba(229, 9, 20, 0.45);
          user-select: none;
        }
        .login-brand-text {
          min-width: 0;
        }
        .login-title {
          margin: 0;
          font-size: 24px;
          line-height: 1.2;
          font-weight: 800;
          color: #fff;
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0 8px;
        }
        .login-title-brand {
          color: #e50914;
          font-family: "Arial Black", Impact, sans-serif;
          font-weight: 900;
          letter-spacing: 0.5px;
          text-transform: lowercase;
        }
        .login-title-main {
          color: #f5f5f5;
          font-weight: 700;
        }
        .login-subtitle {
          margin: 6px 0 0;
          color: #a3a3a3;
          font-size: 13px;
          letter-spacing: 1.5px;
        }
        .login-form {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .login-label {
          display: block;
          margin-bottom: 8px;
          color: #334155;
          font-size: 14px;
          font-weight: 600;
        }
        .login-input {
          width: 100%;
          height: 48px;
          padding: 0 14px;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          font-size: 16px;
          outline: none;
          box-sizing: border-box;
          /* 写死底色和字色：globals.css 暗色模式会把 body 字色变成浅色，
             输入框在白卡上会变成白底白字 */
          background: #ffffff;
          color: #0f172a;
          color-scheme: light;
        }
        .login-input::placeholder {
          color: #94a3b8;
        }
        .login-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }
        .login-btn {
          height: 48px;
          border: none;
          border-radius: 12px;
          background: #2563eb;
          color: #fff;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
        }
        .login-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .login-error {
          font-size: 14px;
          border-radius: 10px;
        }
        .login-footer {
          padding: 14px 20px;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }
        .login-footnote {
          margin: 0;
          font-size: 12px;
          color: #64748b;
          text-align: center;
        }
      `}</style>
    </div>
  );
}
