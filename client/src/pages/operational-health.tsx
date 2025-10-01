import { useEffect, useRef } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import { Header } from '../components/dashboard/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { Calendar } from 'lucide-react';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export default function OperationalHealth() {
  const successRateRef = useRef<HTMLCanvasElement>(null);
  const commonErrorsRef = useRef<HTMLCanvasElement>(null);
  const avgDurationRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const CHART_DEFAULTS = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top' as const,
        },
        tooltip: {
          bodyFont: { size: 14 },
          titleFont: { size: 16, weight: 'bold' as const }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { size: 12 }
          }
        },
        y: {
          grid: { color: '#e2e8f0' },
          ticks: {
            font: { size: 12 }
          }
        }
      }
    };

    // Deployment Success Rate Chart
    if (successRateRef.current) {
      const ctx = successRateRef.current.getContext('2d');
      if (ctx) {
        const successRateChart = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
            datasets: [
              {
                label: 'Success Rate (%)',
                data: [98.5, 99.1, 99.2, 97.8, 98.2, 99.5, 99.6, 99.8],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                fill: true,
                tension: 0.4
              },
              {
                label: 'Failure Rate (%)',
                data: [1.5, 0.9, 0.8, 2.2, 1.8, 0.5, 0.4, 0.2],
                borderColor: '#dc2626',
                backgroundColor: 'rgba(220, 38, 38, 0.1)',
                fill: true,
                tension: 0.4
              }
            ]
          },
          options: {
            ...CHART_DEFAULTS,
            scales: {
              ...CHART_DEFAULTS.scales,
              y: { 
                ...CHART_DEFAULTS.scales.y, 
                suggestedMax: 100, 
                suggestedMin: 0 
              }
            }
          }
        });

        return () => successRateChart.destroy();
      }
    }
  }, []);

  useEffect(() => {
    const CHART_DEFAULTS = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top' as const,
        },
        tooltip: {
          bodyFont: { size: 14 },
          titleFont: { size: 16, weight: 'bold' as const }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { size: 12 }
          }
        },
        y: {
          grid: { color: '#e2e8f0' },
          ticks: {
            font: { size: 12 }
          }
        }
      }
    };

    // Most Common Errors Chart
    if (commonErrorsRef.current) {
      const ctx = commonErrorsRef.current.getContext('2d');
      if (ctx) {
        const commonErrorsChart = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['E_PERM_DENIED', 'E_TOKEN_EXPIRED', 'E_PKG_INVALID', 'TIMEOUT', 'E_CATALOG_LOCKED'],
            datasets: [{
              label: '# of Failures',
              data: [120, 85, 43, 22, 15],
              backgroundColor: ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16'],
            }]
          },
          options: { 
            ...CHART_DEFAULTS, 
            indexAxis: 'y' as const 
          }
        });

        return () => commonErrorsChart.destroy();
      }
    }
  }, []);

  useEffect(() => {
    const CHART_DEFAULTS = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top' as const,
          display: false
        },
        tooltip: {
          bodyFont: { size: 14 },
          titleFont: { size: 16, weight: 'bold' as const }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { size: 12 }
          }
        },
        y: {
          grid: { color: '#e2e8f0' },
          ticks: {
            font: { size: 12 }
          }
        }
      }
    };

    // Average Duration Chart
    if (avgDurationRef.current) {
      const ctx = avgDurationRef.current.getContext('2d');
      if (ctx) {
        const avgDurationChart = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
              label: 'Avg Minutes',
              data: [5.2, 5.1, 5.3, 4.9, 4.8, 4.5],
              borderColor: '#10b981',
              tension: 0.1
            }]
          },
          options: CHART_DEFAULTS
        });

        return () => avgDurationChart.destroy();
      }
    }
  }, []);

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
                      <option defaultValue="Last 30 days">Last 30 days</option>
                      <option>Last 90 days</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                {/* Deployment Success Rate Chart */}
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Deployment Success Rate</h3>
                  <div className="relative h-80">
                    <canvas ref={successRateRef}></canvas>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Most Common Errors Chart */}
                  <div className="bg-white p-6 rounded-lg shadow lg:col-span-2">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Most Common Errors</h3>
                    <div className="relative h-96">
                      <canvas ref={commonErrorsRef}></canvas>
                    </div>
                  </div>

                  {/* Average Deployment Duration */}
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Avg. Deployment Duration</h3>
                    <div className="relative h-96">
                      <canvas ref={avgDurationRef}></canvas>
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
