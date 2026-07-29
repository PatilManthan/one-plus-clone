import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Store from '@/pages/Store';
import Phones from '@/pages/Phones';
import Tablets from '@/pages/Tablets';
import Wearables from '@/pages/Wearables';
import ProductDetail from '@/pages/ProductDetail';
import Support from '@/pages/Support';
import About from '@/pages/About';
import NotFound from '@/pages/NotFound';

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/store" component={Store} />
          <Route path="/phone" component={Phones} />
          <Route path="/phone/:id" component={ProductDetail} />
          <Route path="/tablet" component={Tablets} />
          <Route path="/tablet/:id" component={ProductDetail} />
          <Route path="/wearables" component={Wearables} />
          <Route path="/wearable/:id" component={ProductDetail} />
          <Route path="/audio" component={Wearables} />
          <Route path="/audio/:id" component={ProductDetail} />
          <Route path="/support" component={Support} />
          <Route path="/about" component={About} />
          <Route component={NotFound} />
        </Switch>
      </AnimatePresence>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
