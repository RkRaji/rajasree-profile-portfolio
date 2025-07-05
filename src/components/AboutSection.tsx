
import { Award, Users, Lightbulb, Target } from 'lucide-react';

const AboutSection = () => {
  const achievements = [
    {
      icon: Award,
      title: "Recognition",
      description: "Multiple industry awards for innovation and leadership excellence"
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Leading high-performing teams to deliver transformational results"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pioneering solutions that drive meaningful business impact"
    },
    {
      icon: Target,
      title: "Strategy",
      description: "Developing and executing strategic initiatives for sustainable growth"
    }
  ];
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Driving Impact Through Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            With a proven track record of delivering exceptional results, I bring together strategic thinking, 
            innovative solutions, and collaborative leadership to create lasting value across organizations and communities.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                <achievement.icon className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {achievement.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Ready for Recognition
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                This portfolio showcases a comprehensive collection of achievements, innovations, and leadership 
                initiatives that demonstrate exceptional contribution to the industry and community.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Each award nomination represents a commitment to excellence and a drive to create meaningful, 
                lasting impact through thoughtful innovation and strategic leadership.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">5+</div>
                <div className="text-gray-600 mb-4">Years of Excellence</div>
                
                <div className="text-4xl font-bold text-purple-600 mb-2">50+</div>
                <div className="text-gray-600 mb-4">Successful Projects</div>
                
                <div className="text-4xl font-bold text-pink-600 mb-2">3</div>
                <div className="text-gray-600">Award Nominations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
