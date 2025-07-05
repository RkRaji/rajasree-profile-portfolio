
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, TrendingUp, Users, Target } from 'lucide-react';

const InnovationAward = () => {
  const projects = [
    {
      title: "AI-Powered Process Optimization",
      description: "Developed and implemented a machine learning solution that reduced operational costs by 35% while improving efficiency across multiple departments.",
      impact: "35% cost reduction, 50% faster processing times",
      timeline: "2023-2024",
      status: "Implemented"
    },
    {
      title: "Digital Transformation Initiative",
      description: "Led organization-wide digital transformation, modernizing legacy systems and establishing new technology standards.",
      impact: "90% reduction in manual processes, $2M annual savings",
      timeline: "2022-2023",
      status: "Completed"
    },
    {
      title: "Sustainable Technology Framework",
      description: "Created an innovative framework for sustainable technology adoption that has been adopted by three industry partners.",
      impact: "40% reduction in energy consumption, industry benchmark",
      timeline: "2023-Present",
      status: "Ongoing"
    }
  ];

  const innovations = [
    {
      icon: Lightbulb,
      title: "Breakthrough Solutions",
      description: "Consistently identifying and implementing cutting-edge solutions that address complex business challenges."
    },
    {
      icon: TrendingUp,
      title: "Measurable Impact",
      description: "All innovations deliver quantifiable results with clear ROI and sustainable long-term benefits."
    },
    {
      icon: Users,
      title: "Collaborative Innovation",
      description: "Building cross-functional teams that foster creativity and drive collective innovation success."
    },
    {
      icon: Target,
      title: "Strategic Alignment",
      description: "Ensuring all innovative initiatives align with organizational goals and market opportunities."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mb-6">
            <Lightbulb className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Innovation Excellence Award
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Demonstrating exceptional innovation through transformative solutions, strategic thinking, 
            and measurable impact across technology and business operations.
          </p>
        </div>

        {/* Innovation Approach */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Innovation Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {innovations.map((innovation, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full w-fit">
                    <innovation.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{innovation.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">{innovation.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Projects */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Signature Innovation Projects</h2>
          <div className="space-y-6">
            {projects.map((project, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                      <CardDescription className="text-base">{project.description}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'}>
                        {project.status}
                      </Badge>
                      <Badge variant="outline">{project.timeline}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Measurable Impact:</h4>
                    <p className="text-gray-700">{project.impact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Innovation Metrics */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-4">Innovation Impact Summary</CardTitle>
            <CardDescription className="text-blue-100">
              Quantifiable results demonstrating exceptional innovation performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">$3.2M</div>
                <div className="text-blue-100">Annual Cost Savings</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">85%</div>
                <div className="text-blue-100">Process Efficiency Gain</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">12</div>
                <div className="text-blue-100">Innovation Patents Filed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Supporting Documentation */}
        <div className="mt-16">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Supporting Evidence</CardTitle>
              <CardDescription>
                Comprehensive documentation supporting this innovation award nomination
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Technical Documentation</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Project architecture diagrams</li>
                    <li>• Implementation methodologies</li>
                    <li>• Performance benchmarks</li>
                    <li>• ROI analysis reports</li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Recognition & Validation</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Industry peer reviews</li>
                    <li>• Executive stakeholder endorsements</li>
                    <li>• Third-party impact assessments</li>
                    <li>• Media coverage and case studies</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InnovationAward;
