import { demoData } from '@/lib/demoData';
import Image from 'next/image';
import { FaChalkboardTeacher, FaBook, FaFootballBall, FaMusic, FaFlask } from 'react-icons/fa';

export default function AboutPage() {
  const teachers = demoData.getAllTeachers().slice(0, 6);

  const facilities = [
    {
      name: 'Smart Classrooms',
      description: 'Digitally equipped classrooms with interactive whiteboards',
      icon: FaChalkboardTeacher,
      color: 'text-blue-600',
    },
    {
      name: 'Library & Media Center',
      description: 'Extensive collection of books and digital resources',
      icon: FaBook,
      color: 'text-green-600',
    },
    {
      name: 'Sports Complex',
      description: 'Indoor gymnasium and outdoor playground facilities',
      icon: FaFootballBall,
      color: 'text-red-600',
    },
    {
      name: 'Music & Arts Room',
      description: 'Dedicated spaces for creative expression',
      icon: FaMusic,
      color: 'text-purple-600',
    },
    {
      name: 'Science Lab',
      description: 'Hands-on learning with modern scientific equipment',
      icon: FaFlask,
      color: 'text-yellow-600',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* History Section */}
      <div className="mb-16">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          About Sunrise Elementary
        </h1>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
              Our History
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Established in 1995, Sunrise Elementary School has been a cornerstone of 
              educational excellence in our community for over 25 years. What began as 
              a small neighborhood school has grown into a premier educational institution 
              serving over 500 students annually.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Our commitment to innovative teaching methods, inclusive education, and 
              community involvement has earned us numerous accolades and, more importantly, 
              the trust of generations of families.
            </p>
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-lg flex items-center justify-center">
            <div className="text-center p-8">
              <div className="text-6xl font-bold text-blue-600 dark:text-blue-400 mb-2">25+</div>
              <div className="text-gray-700 dark:text-gray-300">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Our Mission & Vision
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600 dark:text-blue-400">
              Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To provide a nurturing and challenging learning environment that empowers 
              each student to achieve academic excellence, develop character, and become 
              responsible, compassionate citizens of the world.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
              Vision
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To be recognized as a leading elementary school that inspires lifelong learning, 
              fosters innovation, and prepares students to thrive in an ever-changing global society.
            </p>
          </div>
        </div>
      </div>

      {/* Facilities */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Our Facilities
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <Icon className={`w-10 h-10 ${facility.color} mb-4`} />
                <h3 className="text-xl font-semibold mb-2">{facility.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{facility.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Teachers */}
      <div className="mb-16" id="teachers">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Meet Our Teachers
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{teacher.name}</h3>
                    <p className="text-blue-600 dark:text-blue-400">{teacher.subject}</p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {teacher.gradeLevel} • {teacher.experience}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-gray-600 dark:text-gray-300 line-clamp-3">
                  {teacher.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Our Core Values
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {['Excellence', 'Integrity', 'Compassion', 'Innovation'].map((value) => (
            <div
              key={value}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl text-center"
            >
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {value.charAt(0)}
              </div>
              <h3 className="text-lg font-semibold">{value}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}