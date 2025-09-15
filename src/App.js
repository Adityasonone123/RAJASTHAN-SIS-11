import React, { useState, useEffect } from 'react';
import './index.js' 
import { 
  Users, 
  BookOpen, 
  Calendar, 
  BarChart3, 
  Settings, 
  User, 
  Bell, 
  Search,
  Plus,
  Download,
  Filter,
  Eye,
  Edit,
  Trash2,
  AlertTriangle,
  TrendingUp,
  Award,
  Clock,
  Globe,
  Shield,
  Database
} from 'lucide-react';

const RajasthanSIS = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [language, setLanguage] = useState('en');
  const [userRole, setUserRole] = useState('admin');
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [assessments, setAssessments] = useState([]);

  // Multi-language support
  const translations = {
    en: {
      dashboard: 'Dashboard',
      students: 'Students',
      academics: 'Academics',
      attendance: 'Attendance',
      assessment: 'Assessment',
      analytics: 'Analytics',
      settings: 'Settings',
      totalStudents: 'Total Students',
      activeClasses: 'Active Classes',
      avgAttendance: 'Average Attendance',
      completionRate: 'Completion Rate',
      welcomeMessage: 'Welcome to Rajasthan Education Management System',
      nepCompliant: 'NEP 2020 Compliant',
      studentName: 'Student Name',
      rollNumber: 'Roll Number',
      class: 'Class',
      section: 'Section',
      admissionDate: 'Admission Date',
      actions: 'Actions',
      addStudent: 'Add Student',
      searchStudents: 'Search students...',
      dropoutRisk: 'Dropout Risk Analysis',
      highRisk: 'High Risk',
      mediumRisk: 'Medium Risk',
      lowRisk: 'Low Risk',
      academicPerformance: 'Academic Performance',
      attendanceTrend: 'Attendance Trend',
      creditSystem: 'Credit-Based System'
    },
    hi: {
      dashboard: 'डैशबोर्ड',
      students: 'छात्र',
      academics: 'शैक्षणिक',
      attendance: 'उपस्थिति',
      assessment: 'मूल्यांकन',
      analytics: 'विश्लेषण',
      settings: 'सेटिंग्स',
      totalStudents: 'कुल छात्र',
      activeClasses: 'सक्रिय कक्षाएं',
      avgAttendance: 'औसत उपस्थिति',
      completionRate: 'पूर्णता दर',
      welcomeMessage: 'राजस्थान शिक्षा प्रबंधन प्रणाली में आपका स्वागत है',
      nepCompliant: 'NEP 2020 अनुपालन',
      studentName: 'छात्र का नाम',
      rollNumber: 'रोल नंबर',
      class: 'कक्षा',
      section: 'खंड',
      admissionDate: 'प्रवेश दिनांक',
      actions: 'कार्य',
      addStudent: 'छात्र जोड़ें',
      searchStudents: 'छात्रों को खोजें...',
      dropoutRisk: 'ड्रॉपआउट जोखिम विश्लेषण',
      highRisk: 'उच्च जोखिम',
      mediumRisk: 'मध्यम जोखिम',
      lowRisk: 'कम जोखिम',
      academicPerformance: 'शैक्षणिक प्रदर्शन',
      attendanceTrend: 'उपस्थिति रुझान',
      creditSystem: 'क्रेडिट-आधारित प्रणाली'
    }
  };

  const t = translations[language];

  // Sample data initialization
  useEffect(() => {
    setStudents([
      { id: 1, name: 'Priya Sharma', rollNo: 'RJ001', class: '10th', section: 'A', admissionDate: '2024-04-15', attendance: 92, performance: 85, riskLevel: 'low' },
      { id: 2, name: 'Rahul Gupta', rollNo: 'RJ002', class: '10th', section: 'B', admissionDate: '2024-04-16', attendance: 75, performance: 70, riskLevel: 'medium' },
      { id: 3, name: 'Anita Meena', rollNo: 'RJ003', class: '9th', section: 'A', admissionDate: '2024-04-17', attendance: 68, performance: 60, riskLevel: 'high' },
      { id: 4, name: 'Vikash Singh', rollNo: 'RJ004', class: '11th', section: 'C', admissionDate: '2024-04-18', attendance: 88, performance: 78, riskLevel: 'low' },
      { id: 5, name: 'Kavita Jain', rollNo: 'RJ005', class: '12th', section: 'A', admissionDate: '2024-04-19', attendance: 95, performance: 90, riskLevel: 'low' }
    ]);

    setCourses([
      { id: 1, name: 'Mathematics', credits: 4, enrolled: 120, completed: 85 },
      { id: 2, name: 'Science', credits: 4, enrolled: 115, completed: 92 },
      { id: 3, name: 'Social Studies', credits: 3, enrolled: 125, completed: 78 },
      { id: 4, name: 'Hindi', credits: 3, enrolled: 130, completed: 95 },
      { id: 5, name: 'English', credits: 3, enrolled: 128, completed: 88 }
    ]);

    setAssessments([
      { id: 1, title: 'Mid-term Mathematics', type: 'Written', date: '2024-08-15', status: 'completed' },
      { id: 2, title: 'Science Project', type: 'Project', date: '2024-08-20', status: 'ongoing' },
      { id: 3, title: 'Hindi Oral Test', type: 'Oral', date: '2024-08-25', status: 'scheduled' }
    ]);
  }, []);

  const Sidebar = () => (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white h-screen flex flex-col">
      <div className="p-6 border-b border-blue-700">
        <div className="flex items-center space-x-3">
          <Shield className="w-8 h-8 text-yellow-400" />
          <div>
            <h1 className="font-bold text-lg">Rajasthan SIS</h1>
            <p className="text-xs text-blue-200">{t.nepCompliant}</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        {[
          { id: 'dashboard', icon: BarChart3, label: t.dashboard },
          { id: 'students', icon: Users, label: t.students },
          { id: 'academics', icon: BookOpen, label: t.academics },
          { id: 'attendance', icon: Calendar, label: t.attendance },
          { id: 'assessment', icon: Award, label: t.assessment },
          { id: 'analytics', icon: TrendingUp, label: t.analytics },
          { id: 'settings', icon: Eye, label: t.settings }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg mb-2 transition-all ${
              activeModule === item.id ? 'bg-blue-600 shadow-lg' : 'hover:bg-blue-700'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-blue-700">
        <div className="flex items-center space-x-3">
          <User className="w-8 h-8 text-blue-200" />
          <div>
            <p className="font-medium">Admin User</p>
            <p className="text-xs text-blue-300">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );

  const Header = () => (
    <header className="bg-white shadow-md border-b border-gray-200 p-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 capitalize">{t[activeModule] || activeModule}</h2>
          <p className="text-gray-600">{t.welcomeMessage}</p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
          <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-blue-600" />
          <Globe className="w-6 h-6 text-gray-600" />
        </div>
      </div>
    </header>
  );

  const StatCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-l-blue-500">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
          <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
          {trend && (
            <p className="text-sm text-green-600 mt-2 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              {trend}
            </p>
          )}
        </div>
        <Icon className={`w-12 h-12 ${color}`} />
      </div>
    </div>
  );

  const Dashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t.totalStudents} 
          value="2,847" 
          icon={Users} 
          color="text-blue-500"
          trend="+12% from last month"
        />
        <StatCard 
          title={t.activeClasses} 
          value="142" 
          icon={BookOpen} 
          color="text-green-500"
          trend="+5 new classes"
        />
        <StatCard 
          title={t.avgAttendance} 
          value="87.3%" 
          icon={Calendar} 
          color="text-yellow-500"
          trend="+2.1% improvement"
        />
        <StatCard 
          title={t.completionRate} 
          value="94.2%" 
          icon={Award} 
          color="text-purple-500"
          trend="+3.5% this semester"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
            {t.dropoutRisk}
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
              <span className="font-medium text-red-800">{t.highRisk}</span>
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">23 students</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
              <span className="font-medium text-yellow-800">{t.mediumRisk}</span>
              <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm">89 students</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-green-800">{t.lowRisk}</span>
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">2,735 students</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
            {t.academicPerformance}
          </h3>
          <div className="space-y-4">
            {courses.slice(0, 3).map(course => (
              <div key={course.id} className="flex justify-between items-center">
                <span className="font-medium">{course.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${(course.completed / course.enrolled) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{Math.round((course.completed / course.enrolled) * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">{t.creditSystem}</h3>
            <p className="text-blue-100">NEP 2020 compliant credit-based flexible academic pathways</p>
          </div>
          <Database className="w-16 h-16 text-blue-200" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold">4,256</p>
            <p className="text-blue-200">Total Credits</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">89%</p>
            <p className="text-blue-200">Credit Completion</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">127</p>
            <p className="text-blue-200">Flexible Pathways</p>
          </div>
        </div>
      </div>
    </div>
  );

  const Students = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">{t.students}</h3>
          <div className="flex space-x-3">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder={t.searchStudents}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>{t.addStudent}</span>
            </button>
            <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3 font-semibold text-gray-700">{t.studentName}</th>
                <th className="text-left p-3 font-semibold text-gray-700">{t.rollNumber}</th>
                <th className="text-left p-3 font-semibold text-gray-700">{t.class}</th>
                <th className="text-left p-3 font-semibold text-gray-700">{t.section}</th>
                <th className="text-left p-3 font-semibold text-gray-700">Attendance</th>
                <th className="text-left p-3 font-semibold text-gray-700">Risk Level</th>
                <th className="text-left p-3 font-semibold text-gray-700">{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </td>
                  <td className="p-3 text-gray-600">{student.rollNo}</td>
                  <td className="p-3 text-gray-600">{student.class}</td>
                  <td className="p-3 text-gray-600">{student.section}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      student.attendance >= 90 ? 'bg-green-100 text-green-800' :
                      student.attendance >= 75 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {student.attendance}%
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      student.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                      student.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {student.riskLevel === 'low' ? t.lowRisk : 
                       student.riskLevel === 'medium' ? t.mediumRisk : t.highRisk}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex space-x-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const Academics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Course Management</h3>
          <div className="space-y-4">
            {courses.map(course => (
              <div key={course.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">{course.name}</h4>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                    {course.credits} Credits
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Enrolled: {course.enrolled}</span>
                  <span>Completed: {course.completed}</span>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(course.completed / course.enrolled) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Academic Pathways</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border">
              <h4 className="font-semibold text-purple-800">Science Stream</h4>
              <p className="text-sm text-purple-600 mt-1">Physics, Chemistry, Mathematics, Biology</p>
              <div className="mt-2 flex justify-between text-sm">
                <span>Students: 45</span>
                <span>Credits Required: 16</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border">
              <h4 className="font-semibold text-green-800">Commerce Stream</h4>
              <p className="text-sm text-green-600 mt-1">Accountancy, Business Studies, Economics</p>
              <div className="mt-2 flex justify-between text-sm">
                <span>Students: 38</span>
                <span>Credits Required: 14</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border">
              <h4 className="font-semibold text-orange-800">Arts Stream</h4>
              <p className="text-sm text-orange-600 mt-1">History, Geography, Political Science</p>
              <div className="mt-2 flex justify-between text-sm">
                <span>Students: 32</span>
                <span>Credits Required: 12</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">NEP 2020 Compliance Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <BookOpen className="w-8 h-8 text-blue-600 mb-2" />
            <h4 className="font-semibold text-blue-800">Flexible Curriculum</h4>
            <p className="text-sm text-blue-600 mt-1">Multi-disciplinary approach with choice-based credit system</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <Award className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-green-800">Competency-Based Assessment</h4>
            <p className="text-sm text-green-600 mt-1">Regular formative and summative assessments</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
            <h4 className="font-semibold text-purple-800">Continuous Evaluation</h4>
            <p className="text-sm text-purple-600 mt-1">360-degree holistic progress tracking</p>
          </div>
        </div>
      </div>
    </div>
  );

  const Analytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Predictive Analytics</h3>
          <div className="space-y-4">
            <div className="p-4 border-l-4 border-l-red-500 bg-red-50">
              <h4 className="font-semibold text-red-800">Dropout Prediction</h4>
              <p className="text-red-700 text-sm mt-1">AI model identifies at-risk students with 89% accuracy</p>
              <div className="mt-3 flex justify-between">
                <span className="text-sm">Model Accuracy:</span>
                <span className="font-bold text-red-800">89.3%</span>
              </div>
            </div>
            <div className="p-4 border-l-4 border-l-blue-500 bg-blue-50">
              <h4 className="font-semibold text-blue-800">Performance Prediction</h4>
              <p className="text-blue-700 text-sm mt-1">Forecasts academic outcomes based on learning patterns</p>
              <div className="mt-3 flex justify-between">
                <span className="text-sm">Prediction Accuracy:</span>
                <span className="font-bold text-blue-800">92.1%</span>
              </div>
            </div>
            <div className="p-4 border-l-4 border-l-green-500 bg-green-50">
              <h4 className="font-semibold text-green-800">Intervention Recommendations</h4>
              <p className="text-green-700 text-sm mt-1">Automated suggestions for student support measures</p>
              <div className="mt-3 flex justify-between">
                <span className="text-sm">Success Rate:</span>
                <span className="font-bold text-green-800">76.8%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Real-time Insights</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">Daily Active Users</span>
              <span className="text-2xl font-bold text-blue-600">1,847</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">System Utilization</span>
              <span className="text-2xl font-bold text-green-600">94.2%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">Data Processing Speed</span>
              <span className="text-2xl font-bold text-purple-600">2.3ms</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">API Response Time</span>
              <span className="text-2xl font-bold text-orange-600">145ms</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Performance Metrics Dashboard</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-800">87.3%</p>
            <p className="text-sm text-blue-600">Average Attendance</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-800">94.5%</p>
            <p className="text-sm text-green-600">Course Completion</p>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <Users className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-yellow-800">2,847</p>
            <p className="text-sm text-yellow-600">Total Students</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-800">91.2%</p>
            <p className="text-sm text-purple-600">Pass Percentage</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg text-white">
          <h4 className="font-bold text-lg mb-2">AI-Powered Insights</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <p className="text-indigo-200 text-sm">Learning Pace Analysis</p>
              <p className="text-xl font-bold">Fast: 23% | Normal: 65% | Slow: 12%</p>
            </div>
            <div>
              <p className="text-indigo-200 text-sm">Subject Difficulty Rating</p>
              <p className="text-xl font-bold">Math: 8.2 | Science: 7.8 | Lang: 6.1</p>
            </div>
            <div>
              <p className="text-indigo-200 text-sm">Engagement Score</p>
              <p className="text-xl font-bold">High: 78% | Medium: 18% | Low: 4%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const Assessment = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Assessment Management</h3>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Create Assessment</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Formative Assessment</h4>
            <p className="text-3xl font-bold text-blue-600">156</p>
            <p className="text-sm text-blue-600">Ongoing evaluations</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Summative Assessment</h4>
            <p className="text-3xl font-bold text-green-600">42</p>
            <p className="text-sm text-green-600">Term-end evaluations</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Competency-Based</h4>
            <p className="text-3xl font-bold text-purple-600">89</p>
            <p className="text-sm text-purple-600">Skill assessments</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3 font-semibold text-gray-700">Assessment Title</th>
                <th className="text-left p-3 font-semibold text-gray-700">Type</th>
                <th className="text-left p-3 font-semibold text-gray-700">Date</th>
                <th className="text-left p-3 font-semibold text-gray-700">Status</th>
                <th className="text-left p-3 font-semibold text-gray-700">Participants</th>
                <th className="text-left p-3 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assessments.map(assessment => (
                <tr key={assessment.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{assessment.title}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      assessment.type === 'Written' ? 'bg-blue-100 text-blue-800' :
                      assessment.type === 'Project' ? 'bg-green-100 text-green-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {assessment.type}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600">{assessment.date}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      assessment.status === 'completed' ? 'bg-green-100 text-green-800' :
                      assessment.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {assessment.status}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600">
                    {Math.floor(Math.random() * 50) + 20} students
                  </td>
                  <td className="p-3">
                    <div className="flex space-x-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Assessment Analytics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Average Score Across All Assessments</span>
              <span className="text-2xl font-bold text-blue-600">78.5%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-blue-500 h-3 rounded-full" style={{ width: '78.5%' }}></div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-lg font-bold text-green-800">92.1%</p>
                <p className="text-sm text-green-600">Completion Rate</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <p className="text-lg font-bold text-yellow-800">4.2/5</p>
                <p className="text-sm text-yellow-600">Avg. Difficulty</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">NEP 2020 Assessment Features</h3>
          <div className="space-y-3">
            <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
              <h4 className="font-semibold text-blue-800">Continuous Evaluation</h4>
              <p className="text-sm text-blue-600">Regular formative assessments throughout the academic year</p>
            </div>
            <div className="p-3 border-l-4 border-green-500 bg-green-50">
              <h4 className="font-semibold text-green-800">Competency-Based</h4>
              <p className="text-sm text-green-600">Focus on learning outcomes and skill development</p>
            </div>
            <div className="p-3 border-l-4 border-purple-500 bg-purple-50">
              <h4 className="font-semibold text-purple-800">360° Evaluation</h4>
              <p className="text-sm text-purple-600">Holistic assessment including peer and self-evaluation</p>
            </div>
            <div className="p-3 border-l-4 border-orange-500 bg-orange-50">
              <h4 className="font-semibold text-orange-800">Digital Portfolio</h4>
              <p className="text-sm text-orange-600">Comprehensive record of student achievements</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const Attendance = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <Calendar className="w-12 h-12 text-blue-500 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-800">87.3%</h3>
          <p className="text-gray-600">Overall Attendance</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <Users className="w-12 h-12 text-green-500 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-800">2,456</h3>
          <p className="text-gray-600">Present Today</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <Clock className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-800">234</h3>
          <p className="text-gray-600">Late Arrivals</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-800">157</h3>
          <p className="text-gray-600">Absent Today</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Attendance Trends</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Monthly Attendance Rate</h4>
            <div className="space-y-2">
              {['January', 'February', 'March', 'April', 'May'].map((month, index) => {
                const rate = 85 + Math.random() * 10;
                return (
                  <div key={month} className="flex items-center justify-between">
                    <span className="text-gray-600">{month}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${rate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{rate.toFixed(1)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Class-wise Attendance</h4>
            <div className="space-y-3">
              {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map((cls, index) => {
                const rate = 80 + Math.random() * 15;
                return (
                  <div key={cls} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{cls}</span>
                      <span className="text-sm font-bold">{rate.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          rate >= 90 ? 'bg-green-500' : rate >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${rate}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Automated Attendance Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <Shield className="w-8 h-8 text-blue-600 mb-2" />
            <h4 className="font-semibold text-blue-800">Biometric Integration</h4>
            <p className="text-sm text-blue-600 mt-1">Secure fingerprint and facial recognition attendance</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <Bell className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-green-800">SMS Notifications</h4>
            <p className="text-sm text-green-600 mt-1">Real-time attendance alerts to parents</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <BarChart3 className="w-8 h-8 text-purple-600 mb-2" />
            <h4 className="font-semibold text-purple-800">Pattern Analysis</h4>
            <p className="text-sm text-purple-600 mt-1">AI-powered attendance pattern recognition</p>
          </div>
        </div>
      </div>
    </div>
  );

  const Settings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">System Configuration</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span className="font-medium">Multi-tenant Architecture</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Active</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span className="font-medium">SSO Integration</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Enabled</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span className="font-medium">Role-based Access Control</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Configured</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span className="font-medium">Data Encryption</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">AES-256</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Language & Localization</h3>
          <div className="space-y-4">
            <div className="p-3 border rounded-lg">
              <h4 className="font-medium mb-2">Supported Languages</h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">English</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Hindi</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Rajasthani</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Gujarati</span>
              </div>
            </div>
            <div className="p-3 border rounded-lg">
              <h4 className="font-medium mb-2">Regional Scripts</h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Devanagari</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Latin</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Unicode Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">NEP 2020 Compliance Dashboard</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-gradient-to-r from-green-500 to-green-600 rounded-lg text-white">
            <h4 className="font-semibold mb-1">Flexible Curriculum</h4>
            <p className="text-2xl font-bold">✓ Implemented</p>
            <p className="text-sm text-green-100">Multi-disciplinary approach</p>
          </div>
          <div className="p-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg text-white">
            <h4 className="font-semibold mb-1">Credit System</h4>
            <p className="text-2xl font-bold">✓ Active</p>
            <p className="text-sm text-blue-100">Choice-based credits</p>
          </div>
          <div className="p-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg text-white">
            <h4 className="font-semibold mb-1">Holistic Assessment</h4>
            <p className="text-2xl font-bold">✓ Enabled</p>
            <p className="text-sm text-purple-100">360° evaluation</p>
          </div>
          <div className="p-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white">
            <h4 className="font-semibold mb-1">Digital Infrastructure</h4>
            <p className="text-2xl font-bold">✓ Ready</p>
            <p className="text-sm text-orange-100">Cloud-based system</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Integration & APIs</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">External Integrations</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 border rounded">
                <span>UDISE+ Integration</span>
                <span className="text-green-600">Connected</span>
              </div>
              <div className="flex justify-between items-center p-2 border rounded">
                <span>DigiLocker API</span>
                <span className="text-green-600">Active</span>
              </div>
              <div className="flex justify-between items-center p-2 border rounded">
                <span>NCERT Content API</span>
                <span className="text-green-600">Synced</span>
              </div>
              <div className="flex justify-between items-center p-2 border rounded">
                <span>Payment Gateway</span>
                <span className="text-green-600">Secured</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">System Performance</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span>Server Uptime</span>
                <span className="font-bold text-green-600">99.9%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Response Time</span>
                <span className="font-bold text-blue-600">145ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Data Processing</span>
                <span className="font-bold text-purple-600">2.3GB/day</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Concurrent Users</span>
                <span className="font-bold text-orange-600">1,847</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActiveModule = () => {
    switch(activeModule) {
      case 'dashboard': return <Dashboard />;
      case 'students': return <Students />;
      case 'academics': return <Academics />;
      case 'attendance': return <Attendance />;
      case 'assessment': return <Assessment />;
      case 'analytics': return <Analytics />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          {renderActiveModule()}
        </main>
      </div>
    </div>
  );
};

export default RajasthanSIS;