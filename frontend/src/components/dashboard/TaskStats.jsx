import { useState, useEffect } from 'react';
import { tasksAPI } from '../../services/api';
import { CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react';

const TaskStats = () => {
  const [stats, setStats] = useState({
    pending: 0,
    'in-progress': 0,
    completed: 0,
    cancelled: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      console.log('Fetching task stats...');
      const response = await tasksAPI.getTaskStats();
      console.log('Stats response:', response.data);
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalTasks = Object.values(stats).reduce((sum, count) => sum + count, 0);

  const statItems = [
    {
      label: 'Pending',
      value: stats.pending,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      icon: Clock
    },
    {
      label: 'In Progress',
      value: stats['in-progress'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      icon: AlertCircle
    },
    {
      label: 'Completed',
      value: stats.completed,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      icon: CheckCircle
    },
    {
      label: 'Cancelled',
      value: stats.cancelled,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      icon: XCircle
    }
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className={`p-3 rounded-full ${item.bgColor}`}>
                <Icon className={`h-6 w-6 ${item.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{item.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
              </div>
            </div>
          </div>
        );
      })}
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-indigo-100">
            <CheckCircle className="h-6 w-6 text-indigo-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Tasks</p>
            <p className="text-2xl font-semibold text-gray-900">{totalTasks}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskStats;
