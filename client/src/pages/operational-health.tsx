import { Box, Flex } from '@chakra-ui/react';
import { Header } from '../components/dashboard/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { Calendar } from 'lucide-react';

export default function OperationalHealth() {
  return (
    <Box minH="100vh" bg="gray.50">
      <Header />
      <Flex>
        <Sidebar />
        <Box flex="1" minH="calc(100vh - 4rem)">
          <main className="py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Page Header */}
              <div className="md:flex md:items-center md:justify-between mb-8">
                <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate">
                  Operational Health
                </h2>
                <div className="mt-4 flex md:mt-0 md:ml-4">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <select className="pl-10 pr-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                {/* Deployment Success Rate Chart */}
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Deployment Success Rate</h3>
                  <div className="flex items-center justify-center h-80 text-slate-400">
                    <p>Chart visualization coming soon</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Most Common Errors Chart */}
                  <div className="bg-white p-6 rounded-lg shadow lg:col-span-2">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Most Common Errors</h3>
                    <div className="flex items-center justify-center h-96 text-slate-400">
                      <p>Chart visualization coming soon</p>
                    </div>
                  </div>

                  {/* Average Deployment Duration */}
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Avg. Deployment Duration</h3>
                    <div className="flex items-center justify-center h-96 text-slate-400">
                      <p>Chart visualization coming soon</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </Box>
      </Flex>
    </Box>
  );
}
