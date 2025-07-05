
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, TrendingUp, Heart, Star } from 'lucide-react';

const LeadershipAward = () => {
  const initiatives = [
    {
      title: "Cross-Functional Team Excellence Program",
      description: "Developed and led a comprehensive program that increased team productivity by 45% while improving employee satisfaction scores.",
      impact: "45% productivity increase, 92% employee satisfaction",
      scope: "150+ team members across 5 departments",
      timeline: "2023-Present"
    },
    {
      title: "Mentorship & Development Initiative",
      description: "Created a structured mentorship program that has successfully developed 25+ emerging leaders within the organization.",
      impact: "25 leaders promoted, 89% retention rate",
      scope: "Organization-wide implementation",
      timeline: "2022-2024"
    },
    {
      title: "Strategic Transformation Leadership",
      description: "Led organization through major strategic transformation, maintaining team morale and delivering all key objectives ahead of schedule.",
      impact: "100% objective completion, 15% ahead of timeline",
      scope: "500+ stakeholders affected",
      timeline: "2021-2023"
    }
  ];

  const qualities = [
    {
      icon: Users,
      title: "Team Empowerment",
      description: "Building high-performing teams through trust, delegation, and strategic development of individual strengths."
    },
    {
      icon: TrendingUp,
      title: "Results-Driven",
      description: "Consistently delivering exceptional results while maintaining focus on sustainable growth and team well-being."
    },
    {
      icon: Heart,
      title: "People-Centered",
      description: "Prioritizing team member growth, work-life balance, and creating inclusive environments where everyone thrives."
    },
    {
      icon: Star,
      title: "Visionary Thinking",
      description: "Developing and communicating compelling visions that inspire teams to achieve ambitious goals."
    }
  ];

  const testimonials = [
    {
      quote: "Exceptional leader who consistently brings out the best in every team member while delivering outstanding business results.",
      role: "Senior Director, Operations"
    },
    {
      quote: "A rare combination of strategic thinking and genuine care for people that creates lasting positive impact.",
      role: "VP of Human Resources"
    },
    {
      quote: "Transformed our department culture and performance through authentic leadership and clear vision.",
      role: "Team Lead, Product Development"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mb-6">
            <Users className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Leadership Excellence Award
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Demonstrating exceptional leadership through people development, strategic vision, 
            and the ability to inspire teams to achieve extraordinary results.
          </p>
        </div>

        {/* Leadership Philosophy */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Leadership Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualities.map((quality, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full w-fit">
                    <quality.icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg">{quality.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">{quality.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Leadership Initiatives */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Leadership Impact Initiatives</h2>
          <div className="space-y-6">
            {initiatives.map((initiative, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl mb-2">{initiative.title}</CardTitle>
                  <CardDescription className="text-base">{initiative.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Impact Results:</h4>
                      <p className="text-gray-700">{initiative.impact}</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Scope & Timeline:</h4>
                      <p className="text-gray-700 mb-1">{initiative.scope}</p>
                      <Badge variant="outline">{initiative.timeline}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Leadership Recognition</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg bg-gradient-to-br from-white to-purple-50">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-purple-600 mb-4">
                      <Star className="w-8 h-8 mx-auto" />
                    </div>
                    <blockquote className="text-gray-700 italic mb-4 leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="text-sm font-medium text-gray-900">
                      {testimonial.role}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Leadership Metrics */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-4">Leadership Impact Metrics</CardTitle>
            <CardDescription className="text-purple-100">
              Quantifiable results demonstrating exceptional leadership effectiveness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-purple-100">Team Retention Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">200+</div>
                <div className="text-purple-100">People Led</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">45%</div>
                <div className="text-purple-100">Productivity Increase</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25</div>
                <div className="text-purple-100">Leaders Developed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Development & Recognition */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Leadership Development & Recognition</CardTitle>
            <CardDescription>
              Continuous growth and external validation of leadership excellence
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold mb-3">Professional Development</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Executive Leadership Program Graduate</li>
                  <li>• Certified Change Management Professional</li>
                  <li>• Strategic Planning & Execution Certification</li>
                  <li>• Emotional Intelligence Leadership Training</li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold mb-3">External Recognition</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• "Leader of the Year" - Industry Association</li>
                  <li>• Board Advisory Positions (2)</li>
                  <li>• Leadership Conference Keynote Speaker</li>
                  <li>• Mentorship Program Advisory Committee</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LeadershipAward;
