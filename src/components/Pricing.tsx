import { Check, Clock, FileText } from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
  features: string[];
  icon: React.ReactNode;
}

interface PricingProps {
  onSelectService: (serviceId: string) => void;
}

export default function Pricing({ onSelectService }: PricingProps) {
  const services: PricingTier[] = [
    {
      id: 'quick-call',
      name: 'Quick Call',
      price: 300,
      duration: 30,
      description: 'Perfect for quick questions and brief consultations',
      icon: <Clock className="w-8 h-8" />,
      features: [
        '30-minute session',
        'Quick advice & guidance',
        'Project brief discussion',
        'Email follow-up',
      ],
    },
    {
      id: 'hourly',
      name: 'Hourly Consultation',
      price: 500,
      duration: 60,
      description: 'Comprehensive consultation for project planning',
      icon: <Clock className="w-8 h-8" />,
      features: [
        '60-minute session',
        'Detailed project discussion',
        'Technical recommendations',
        'Architecture overview',
        'Email follow-up & resources',
      ],
    },
    {
      id: 'full-review',
      name: 'Full Project Review',
      price: 1500,
      duration: 120,
      description: 'In-depth code review and comprehensive evaluation',
      icon: <FileText className="w-8 h-8" />,
      features: [
        '2-hour detailed session',
        'Complete code review',
        'Performance analysis',
        'Best practices guidance',
        'Written report & recommendations',
        'Priority email support',
      ],
    },
    {
      id: 'resume-review',
      name: 'Resume Review',
      price: 200,
      duration: 45,
      description: 'Professional resume optimization and feedback',
      icon: <FileText className="w-8 h-8" />,
      features: [
        '45-minute session',
        'Resume analysis',
        'Interview preparation tips',
        'LinkedIn optimization',
        'Enhanced resume provided',
      ],
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Consultancy Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Get professional guidance on your projects, career, and technical growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600" />

              <div className="p-6 flex flex-col flex-grow">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">{service.icon}</div>
                </div>

                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {service.name}
                </h3>

                <div className="mb-4">
                  <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                    ₹{service.price}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                    {service.duration} minutes
                  </p>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-6 flex-grow">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 dark:text-gray-300 text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onSelectService(service.id)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
