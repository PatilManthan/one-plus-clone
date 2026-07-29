import { Link } from 'wouter';
import { Button } from '@/components/ui/button-variants';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-white">
      <div className="text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl font-bold text-[#FF3E30] mb-4">404</h1>
          <h2 className="text-3xl font-bold text-[#1C1C1C] mb-4">Page Not Found</h2>
          <p className="text-lg text-[#666666] mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <Button variant="primary" data-testid="button-home">
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
