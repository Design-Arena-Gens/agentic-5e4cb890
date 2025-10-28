'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    {
      id: 'mathematics',
      title: 'Mathematics',
      icon: '🔢',
      description: 'Algebra, Geometry, Calculus, Statistics',
      courses: ['Basic Algebra', 'Trigonometry', 'Calculus I', 'Linear Algebra']
    },
    {
      id: 'science',
      title: 'Science',
      icon: '🔬',
      description: 'Physics, Chemistry, Biology, Earth Science',
      courses: ['Introduction to Physics', 'Organic Chemistry', 'Cell Biology', 'Environmental Science']
    },
    {
      id: 'languages',
      title: 'Languages',
      icon: '🌍',
      description: 'English, Spanish, French, Mandarin',
      courses: ['English Grammar', 'Spanish Basics', 'French Conversation', 'Mandarin Writing']
    },
    {
      id: 'programming',
      title: 'Programming',
      icon: '💻',
      description: 'Web Dev, Python, JavaScript, Data Science',
      courses: ['HTML & CSS', 'Python Basics', 'React Development', 'Machine Learning']
    },
    {
      id: 'arts',
      title: 'Arts & Music',
      icon: '🎨',
      description: 'Drawing, Painting, Music Theory, Design',
      courses: ['Digital Art', 'Watercolor Basics', 'Music Theory 101', 'Graphic Design']
    },
    {
      id: 'history',
      title: 'History',
      icon: '📚',
      description: 'World History, Ancient Civilizations, Modern Era',
      courses: ['Ancient Rome', 'World War II', 'Renaissance Period', 'Asian History']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">📖</span>
              <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">TeachHub</h1>
            </div>
            <div className="flex space-x-6">
              <Link href="#courses" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">Courses</Link>
              <Link href="#teachers" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">Teachers</Link>
              <Link href="#about" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">About</Link>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">Sign In</button>
            </div>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        <section className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Learn Anything, Anytime
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Access world-class education from expert teachers across all subjects
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg">
              Start Learning
            </button>
            <button className="bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 px-8 py-3 rounded-lg text-lg font-semibold hover:shadow-lg transition border-2 border-indigo-600">
              Become a Teacher
            </button>
          </div>
        </section>

        <section id="courses" className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
            Explore Categories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition transform hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {category.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {category.description}
                </p>
                {selectedCategory === category.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Popular Courses:</h5>
                    <ul className="space-y-2">
                      {category.courses.map((course, idx) => (
                        <li key={idx} className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">
                          • {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <button className="mt-4 w-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 px-4 py-2 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-800 transition">
                  View Courses
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-16">
          <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            Why Choose TeachHub?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">⭐</div>
              <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Expert Teachers</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Learn from certified professionals with years of teaching experience
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📱</div>
              <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Learn Anywhere</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Access courses on any device, anytime, at your own pace
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎓</div>
              <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Certificates</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Earn recognized certificates upon course completion
              </p>
            </div>
          </div>
        </section>

        <section id="teachers" className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
            Featured Teachers
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { name: 'Dr. Sarah Chen', subject: 'Mathematics', rating: 4.9, students: 12500 },
              { name: 'Prof. James Wilson', subject: 'Physics', rating: 4.8, students: 9800 },
              { name: 'Maria Garcia', subject: 'Languages', rating: 5.0, students: 15200 },
              { name: 'David Kim', subject: 'Programming', rating: 4.9, students: 18600 }
            ].map((teacher, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {teacher.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{teacher.name}</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-2">{teacher.subject}</p>
                <div className="flex items-center justify-center space-x-1 mb-2">
                  <span className="text-yellow-500">⭐</span>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">{teacher.rating}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{teacher.students.toLocaleString()} students</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Learning Journey?</h3>
          <p className="text-xl mb-6">Join thousands of students already learning on TeachHub</p>
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg">
            Get Started Free
          </button>
        </section>
      </main>

      <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h5 className="text-lg font-bold mb-4">TeachHub</h5>
              <p className="text-gray-400">Empowering learners worldwide with quality education</p>
            </div>
            <div>
              <h5 className="text-lg font-bold mb-4">Learn</h5>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">All Courses</Link></li>
                <li><Link href="#" className="hover:text-white">Categories</Link></li>
                <li><Link href="#" className="hover:text-white">Free Courses</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-lg font-bold mb-4">Teach</h5>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Become a Teacher</Link></li>
                <li><Link href="#" className="hover:text-white">Teacher Resources</Link></li>
                <li><Link href="#" className="hover:text-white">Guidelines</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-lg font-bold mb-4">Company</h5>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">About Us</Link></li>
                <li><Link href="#" className="hover:text-white">Contact</Link></li>
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TeachHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
