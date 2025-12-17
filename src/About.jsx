import { 
  FaReact, 
  FaWind, 
  FaCloudSun, 
  FaRoute,
  FaCode,
  FaPalette,
  FaMobileAlt,
  FaShieldAlt,
  FaBolt,
  FaGlobeAmericas
} from "react-icons/fa";
import { 
  WiCloudRefresh,
  WiDaySunny,
  WiRainMix,
  WiBarometer 
} from "react-icons/wi";
import { SiTailwindcss } from "react-icons/si";
import { TbApi } from "react-icons/tb";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Hero Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-6 shadow-lg">
            <WiDaySunny className="text-5xl text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-4">
            About WeatherWise
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-400 to-cyan-300 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
            Your intelligent weather companion delivering precise forecasts with elegance
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - App Features */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-xl p-8 transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <FaCloudSun className="text-3xl text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">App Features</h2>
              </div>
              
              <div className="space-y-6">
                {[
                  { icon: <FaMobileAlt className="text-2xl" />, title: "Responsive Design", desc: "Perfect experience on all devices" },
                  { icon: <FaBolt className="text-2xl" />, title: "Real-time Updates", desc: "Live weather data refresh" },
                  { icon: <WiBarometer className="text-2xl" />, title: "Detailed Metrics", desc: "Temperature, humidity, wind & more" },
                  { icon: <FaShieldAlt className="text-2xl" />, title: "Reliable Data", desc: "Accurate forecasts from trusted sources" },
                  { icon: <WiCloudRefresh className="text-2xl" />, title: "Dynamic Icons", desc: "Weather-appropriate visual indicators" }
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-3 rounded-xl hover:bg-blue-50 transition-colors duration-300">
                    <div className={`p-2 rounded-lg ${idx % 2 === 0 ? 'bg-blue-100 text-blue-600' : 'bg-cyan-100 text-cyan-600'}`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{feature.title}</h3>
                      <p className="text-gray-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Tech Stack */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-xl p-8 border border-blue-100 transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl">
                  <FaCode className="text-3xl text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Built With</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <FaReact className="text-4xl" />, name: "React", color: "from-blue-500 to-cyan-400" },
                  { icon: <SiTailwindcss className="text-4xl" />, name: "Tailwind CSS", color: "from-cyan-500 to-teal-400" },
                  { icon: <TbApi className="text-4xl" />, name: "Weather API", color: "from-emerald-500 to-green-400" },
                  { icon: <FaRoute className="text-4xl" />, name: "React Router", color: "from-red-500 to-pink-400" },
                  { icon: <FaPalette className="text-4xl" />, name: "React Icons", color: "from-purple-500 to-indigo-400" },
                  { icon: <WiRainMix className="text-4xl" />, name: "Modern UI", color: "from-orange-500 to-yellow-400" }
                ].map((tech, idx) => (
                  <div 
                    key={idx} 
                    className="group relative overflow-hidden bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${tech.color} mb-4 text-white`}>
                        {tech.icon}
                      </div>
                      <h3 className="font-bold text-gray-800 text-lg">{tech.name}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl shadow-2xl p-10 text-white mb-16">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/4 flex justify-center">
              <div className="p-6 bg-white/20 backdrop-blur-sm rounded-2xl">
                <FaGlobeAmericas className="text-6xl" />
              </div>
            </div>
            <div className="lg:w-3/4 text-center lg:text-left">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-xl mb-4">
                To make weather information accessible, beautiful, and useful for everyone, 
                everywhere.
              </p>
              <p className="text-lg opacity-90">
                We believe weather data should be presented in a way that's not only accurate 
                but also delightful to interact with. Every component, icon, and animation is 
                crafted to enhance your experience.
              </p>
            </div>
          </div>
        </div>

      </div>

      
    </div>
  );
}

export default About;