import { Palette, Code, Smartphone, Server, ShoppingCart, LineChart } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description:
        'Building responsive, high-performance websites and web applications using modern frameworks and best practices.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description:
        'Creating cross-platform mobile applications with React Native for seamless experiences on iOS and Android.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description:
        'Developing robust server-side solutions, RESTful APIs, and database architectures for scalable applications.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description:
        'Designing intuitive and visually appealing user interfaces that provide exceptional user experiences.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce Solutions',
      description:
        'Building complete e-commerce platforms with payment integration, inventory management, and admin dashboards.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: LineChart,
      title: 'Performance Optimization',
      description:
        'Optimizing applications for speed, SEO, and user engagement with modern tools and performance best practices.',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive development solutions tailored to bring your ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity duration-300 blur-2xl"
                   style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />

              <div className={`inline-block p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.description}
              </p>

              <div className={`mt-6 h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${service.color} rounded-full`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
