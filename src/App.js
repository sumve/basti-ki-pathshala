import React, { useState } from 'react';
import { Home, Users, Info, Menu } from 'lucide-react';

const Button = ({ children, onClick, className = '' }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${className}`}
  >
    {children}
  </button>
);

const Input = ({ type = 'text', placeholder, value, onChange, className = '' }) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
  />
);

const Textarea = ({ placeholder, value, onChange, className = '' }) => (
  <textarea
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    rows="4"
    className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y ${className}`}
  ></textarea>
);

const Card = ({ children, className = '' }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg ${className}`}>
    {children}
  </div>
);

const SinglePageApp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interests: '',
    availability: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setMessage('Please fill in all required fields (Name, Email, Phone).');
      setMessageType('error');
      return;
    }
    console.log('Volunteer Form Submitted:', formData);
    setMessage('Thank you for your interest! Your application has been submitted.');
    setMessageType('success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      interests: '',
      availability: ''
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <section id="home" className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex flex-col items-center justify-center p-4">
        <Card className="max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-blue-800 mb-6 leading-tight">
            Empowering Communities, Inspiring Change
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            Join us in our mission to create a brighter future for everyone. Your support makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button onClick={() => scrollToSection('volunteer-section')} className="flex items-center justify-center gap-2">
              <Users size={20} /> Become a Volunteer
            </Button>
            <Button onClick={() => scrollToSection('about-section')} className="bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2">
              <Info size={20} /> Learn More About Us
            </Button>
          </div>
        </Card>
      </section>

      <section id="volunteer-section" className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center p-4 py-16">
        <Card className="w-full max-w-lg p-8">
          <h2 className="text-4xl font-bold text-center text-blue-800 mb-8">Become a Volunteer</h2>
          {message && (
            <div className={`p-4 rounded-lg mb-6 text-center ${messageType === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 text-lg font-medium mb-2">Full Name</label>
              <Input
                id="name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-lg font-medium mb-2">Email Address</label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-gray-700 text-lg font-medium mb-2">Phone Number</label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 12345 67890"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="interests" className="block text-gray-700 text-lg font-medium mb-2">Areas of Interest (e.g., Education, Environment)</label>
              <Textarea
                id="interests"
                name="interests"
                placeholder="Tell us what causes you're passionate about..."
                value={formData.interests}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="availability" className="block text-gray-700 text-lg font-medium mb-2">Your Availability</label>
              <Input
                id="availability"
                name="availability"
                placeholder="e.g., Weekends, Mon/Wed evenings"
                value={formData.availability}
                onChange={handleChange}
              />
            </div>
            <Button type="submit" className="w-full py-3 text-xl flex items-center justify-center gap-2">
              Submit Application
            </Button>
          </form>
        </Card>
      </section>

      <section id="about-section" className="min-h-screen bg-gradient-to-br from-blue-100 to-cyan-100 flex flex-col items-center justify-center p-4 py-16">
        <Card className="max-w-4xl p-8 text-center md:text-left">
          <h2 className="text-4xl font-bold text-center text-blue-800 mb-8">About Basti Ki Pathshala Foundation</h2>
          <div className="space-y-6 text-gray-700 text-lg">
            <p>
            At Basti Ki Pathshala Foundation, our mission is clear: to break the barriers of education in underserved communities. We are dedicated to providing quality education to children living in slum areas, ensuring that every child has the opportunity to thrive and succeed. Our goal is to create a nurturing learning environment where every child can access the tools, resources, and support they need to unlock their full potential. Through innovative teaching methods, community engagement, and strategic partnerships, we empower children with the knowledge and skills necessary to build a brighter future for themselves and their communities. Our mission extends beyond the classroom as we work tirelessly to bridge the educational gap and foster long-term, sustainable change in the lives of marginalized families. Together, we strive to rewrite the narrative of education, one child at a time.
            </p>
          </div>
          <div className="mt-8 text-center">
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">Our Vision</h3>
            <p className="text-gray-600 italic">
              "A world where every individual has access to fundamental rights and opportunities, leading to empowered, healthy, and sustainable communities."
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
};


const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavLinkClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false); 
    }
  };

  return (
    <div className="font-sans antialiased bg-gray-50">
      <header className="bg-white shadow-md p-4 sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-700">
            Basti Ki Pathshala Foundation
          </div>
          <nav className="hidden md:flex space-x-6">
            <a
              href="#home"
              onClick={() => handleNavLinkClick('home')}
              className="flex items-center gap-1 text-lg font-medium text-gray-700 hover:text-blue-500 transition-colors duration-200"
            >
              <Home size={18} /> Home
            </a>
            <a
              href="#volunteer-section"
              onClick={() => handleNavLinkClick('volunteer-section')}
              className="flex items-center gap-1 text-lg font-medium text-gray-700 hover:text-blue-500 transition-colors duration-200"
            >
              <Users size={18} /> Volunteer
            </a>
            <a
              href="#about-section"
              onClick={() => handleNavLinkClick('about-section')}
              className="flex items-center gap-1 text-lg font-medium text-gray-700 hover:text-blue-500 transition-colors duration-200"
            >
              <Info size={18} /> About Us
            </a>
          </nav>
          <div className="md:hidden">
            <Button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="bg-transparent hover:bg-gray-100 text-gray-700 p-2 rounded-lg">
              <Menu size={24} />
            </Button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-white mt-4 rounded-lg shadow-lg py-2">
            <ul className="flex flex-col space-y-2 px-4">
              <li>
                <a
                  href="#home"
                  onClick={() => handleNavLinkClick('home')}
                  className="block py-2 text-lg font-medium text-gray-700 hover:text-blue-500 flex items-center gap-2"
                >
                  <Home size={18} /> Home
                </a>
              </li>
              <li>
                <a
                  href="#volunteer-section"
                  onClick={() => handleNavLinkClick('volunteer-section')}
                  className="block py-2 text-lg font-medium text-gray-700 hover:text-blue-500 flex items-center gap-2"
                >
                  <Users size={18} /> Volunteer
                </a>
              </li>
              <li>
                <a
                  href="#about-section"
                  onClick={() => handleNavLinkClick('about-section')}
                  className="block py-2 text-lg font-medium text-gray-700 hover:text-blue-500 flex items-center gap-2"
                >
                  <Info size={18} /> About Us
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main>
        <SinglePageApp />
      </main>

      <footer className="bg-gray-800 text-white p-6 text-center">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} Basti Ki Pathshala Foundation. All rights reserved.</p>
          <p className="mt-2 text-sm">
            Address: 123 NGO Lane, Community City, 98765 | Email: info@bastikipathshala.org | Phone: (123) 456-7890
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;