import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../src/services/auth';
import { Loader2, Sparkles } from 'lucide-react';

const IndexPage: React.FC = () => {
  const router = useRouter();
  const { loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (isAuthenticated()) {
        router.push('/dashboard');
      } else {
        router.push('/signin');
      }
    }
  }, [isAuthenticated, loading, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-cyan-100 rounded-full blur-3xl opacity-50 animate-pulse delay-700"></div>

      <div className="relative z-10 flex flex-col items-center space-y-5">
        {/* Animated Loading Icon */}
        <div className="relative">
          <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
          <Sparkles className="h-4 w-4 text-cyan-400 absolute -top-1.5 -right-1.5 animate-bounce" />
        </div>

        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-800 tracking-tight">
            Loading TaskFlow Pro
          </h2>
          <p className="mt-1.5 text-sm font-medium text-gray-400 uppercase tracking-wider">
            Authenticating...
          </p>
        </div>
      </div>
    </div>
  );
};

export default IndexPage;