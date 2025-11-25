import { Code2, Database, Globe, Layers, Server, Smartphone } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: 'Frontend Development',
      items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vue.js'],
    },
    {
      icon: Server,
      title: 'Backend Development',
      items: ['Node.js', 'Express', 'Python', 'REST APIs', 'GraphQL'],
    },
    {
      icon: Database,
      title: 'Database & Cloud',
      items: ['PostgreSQL', 'MongoDB', 'Supabase', 'AWS', 'Firebase'],
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      items: ['React Native', 'Progressive Web Apps', 'Responsive Design'],
    },
    {
      icon: Layers,
      title: 'DevOps & Tools',
      items: ['Git', 'Docker', 'CI/CD', 'Linux', 'Vercel'],
    },
    {
      icon: Globe,
      title: 'Web Technologies',
      items: ['HTML5', 'CSS3', 'JavaScript', 'WebSockets', 'PWA'],
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate developer with expertise in building scalable web applications
            and delivering exceptional user experiences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 dark:text-white">
              Full Stack Developer & Problem Solver
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I'm a dedicated full stack developer who loves turning complex problems
              into simple, beautiful, and intuitive solutions. With a strong foundation
              in both frontend and backend technologies, I create seamless digital
              experiences that users love.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My approach combines technical expertise with creative thinking, ensuring
              that every project not only works flawlessly but also delivers an
              exceptional user experience. I'm constantly learning and staying up-to-date
              with the latest industry trends and best practices.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-gray-700 dark:text-gray-300">Available for hire</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span className="text-gray-700 dark:text-gray-300">Open to collaborations</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Quick Stats
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    Frontend Development
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">95%</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-slide-in" style={{ width: '95%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    Backend Development
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">90%</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-slide-in" style={{ width: '90%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    Database Design
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">88%</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-slide-in" style={{ width: '88%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    UI/UX Design
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">85%</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-slide-in" style={{ width: '85%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-800 dark:text-white">
                  {skill.title}
                </h4>
              </div>
              <ul className="space-y-2">
                {skill.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-gray-600 dark:text-gray-300 flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
