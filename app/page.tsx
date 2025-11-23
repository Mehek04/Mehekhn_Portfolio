import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Mail, ExternalLink, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ContactForm } from "@/components/contact-form"
import { Navbar } from "@/components/navbar"
import { ScrollIndicator } from "@/components/scroll-indicator"
import { SmoothScroll } from "@/components/smooth-scroll"
import { HeroSection } from "@/components/hero-section"
import {  
  AnimatedSection,
  AnimatedCard,
  ParticleBackground,
  AnimatedGradientBackground
} from "@/components/client-animations"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Background Effects */}
      <AnimatedGradientBackground />
      <ParticleBackground />
      <ScrollIndicator />
      <SmoothScroll />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-white dark:bg-gray-800 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection direction="left" delay={0.2}>
              <div className="space-y-4">
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  I’m a Software Engineer skilled in Java, SQL, and full-stack development, with a strong foundation in OOP, DSA, and modern web technologies. I enjoy building scalable applications, solving complex problems, and creating clean, user-focused digital experiences.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  With a strong background in Java development, full-stack web technologies, and database-driven application design, I specialize in building secure, scalable, and user-centric software solutions that deliver real business value.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  I'm proficient in Java, SQL, and full-stack web technologies, with hands-on experience building end-to-end applications using PHP, React, MySQL, HTML, CSS, and JavaScript. I also work with modern tools like Git, GitHub, and REST APIs to create seamless, scalable, and secure software solutions.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.4}>
              <div>
                <h3 className="text-xl font-semibold mb-4">Key Expertise</h3>
                <ul className="space-y-2">
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Java Development & Object-Oriented Programming
                    </span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">Full-Stack Web Development (React, PHP, HTML, CSS, JavaScript)</span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">Database Design, SQL Queries & MySQL Optimization</span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">REST API Integration & Backend Application Development</span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">Data Structures, Algorithms & Problem-Solving (150+ DSA Problems)</span>
                  </li>
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-4 bg-gray-50 dark:bg-gray-900 relative">
        <div className="container mx-auto max-w-6xl relative z-10">

          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">Professional Experience</h2>
          </AnimatedSection>

          <div className="space-y-8">

            {/* Infosys Springboard Internship */}
            <AnimatedSection delay={0.2}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-600 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Software Developer Intern</h3>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">
                      Infosys Springboard – Virtual Internship
                    </p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">2025 – Present</p>
                </div>

                <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                  <li>
                    Currently working on <strong>CampusTrack – Intelligent Lost and Found Locator</strong>, an AI-assisted web platform to help students identify and retrieve lost items on campus.
                  </li>
                  <li>
                    Building a responsive web system using <strong>HTML, CSS, JavaScript, PHP, and MySQL</strong>.
                  </li>
                  <li>
                    Implementing <strong>smart search, categorization, and real-time matching</strong> for found vs. reported items.
                  </li>
                  <li>
                    Following <strong>SDLC, documentation, and deployment workflows</strong> guided by Infosys mentors.
                  </li>
                  <li>
                    Enhancing usability with <strong>clean UI/UX and accessible navigation flows</strong>.
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Salesforce Internship */}
            <AnimatedSection delay={0.3}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-600 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Salesforce Developer Intern</h3>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">
                      SmartBridge × Salesforce × AICTE
                    </p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">May 2025 – July 2025</p>
                </div>

                <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                  <li>
                    Completed an <strong>8-week virtual internship</strong> on Salesforce Developer track.
                  </li>
                  <li>
                    Worked on <strong>Organizational Setup, Data Management, Security Management, and Developer Fundamentals</strong>.
                  </li>
                  <li>
                    Built automation flows and UI components using <strong>Lightning Web Components</strong>.
                  </li>
                  <li>
                    Gained hands-on experience with <strong>Apex programming</strong> and process automation.
                  </li>
                  <li>
                    Earned key superbadges including <strong>Apex Specialist</strong> and <strong>Object Relationships</strong>.
                  </li>
                  <li>
                    Achieved the title of <strong>Agentblazer Champion</strong>.
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Research Publication */}
            <AnimatedSection delay={0.4}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-600 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Research Author</h3>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">
                      I2ITCON 2025 – International Conference
                    </p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">2025</p>
                </div>

                <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                  <li>
                    Published a paper titled <strong>“AI-Driven Innovations in Healthcare.”</strong>
                  </li>
                  <li>
                    Researched applications of AI for medical automation, monitoring, and diagnostic support.
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* DSA / Problem Solving */}
            <AnimatedSection delay={0.5}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-600 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Problem Solving & Competitive Programming</h3>
                    <p className="text-purple-600 dark:text-purple-400">LeetCode & CodeChef</p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">Ongoing</p>
                </div>

                <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                  <li>Solved <strong>200+ DSA problems</strong> focusing on algorithms and optimization.</li>
                  <li>Strengthened analytical skills through regular coding challenges.</li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Volunteering */}
            <AnimatedSection delay={0.6}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-600 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Volunteer & Event Organizer</h3>
                    <p className="text-purple-600 dark:text-purple-400">AIET & Community Activities</p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">2022 – Present</p>
                </div>

                <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                  <li>Actively contributed to various college-level events and technical activities.</li>
                  <li>Supported juniors in academics and technical learning sessions.</li>
                </ul>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>


      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 bg-white dark:bg-gray-800 relative">
        <div className="container mx-auto max-w-6xl relative z-10">

          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">Featured Projects</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* CampusTrack – Intelligent Lost & Found Locator */}
            <AnimatedCard delay={0.2}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>CampusTrack – Lost & Found Locator</CardTitle>
                  <CardDescription>Infosys Springboard Internship Project</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="aspect-video relative rounded-md overflow-hidden mb-4 bg-gray-100 dark:bg-gray-700 hover:scale-[1.02] transition-transform duration-500">
                    <Image src="/placeholder.svg" alt="CampusTrack" fill className="object-cover" />
                  </div>

                  <p className="text-gray-700 dark:text-gray-300">
                    A smart campus platform to help students locate lost items using intelligent search,
                    category-based filtering, and real-time matching between reported and found items.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="outline">PHP</Badge>
                    <Badge variant="outline">MySQL</Badge>
                    <Badge variant="outline">HTML</Badge>
                    <Badge variant="outline">CSS</Badge>
                    <Badge variant="outline">JavaScript</Badge>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button variant="outline" className="w-full group relative overflow-hidden" disabled>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Project
                    <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></span>
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>

            {/* Employee Attendance Management System */}
            <AnimatedCard delay={0.3}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>Employee Attendance Management System</CardTitle>
                  <CardDescription>Role-based web application</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="aspect-video relative rounded-md overflow-hidden mb-4 bg-gray-100 dark:bg-gray-700 hover:scale-[1.02] transition-transform">
                    <Image src="/placeholder.svg" alt="Attendance System" fill className="object-cover" />
                  </div>

                  <p className="text-gray-700 dark:text-gray-300">
                    Created a complete attendance management system with authentication, daily logs, leave
                    requests, and admin dashboard with automated reporting.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="outline">PHP</Badge>
                    <Badge variant="outline">MySQL</Badge>
                    <Badge variant="outline">Bootstrap</Badge>
                    <Badge variant="outline">Sessions</Badge>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button variant="outline" className="w-full group relative overflow-hidden" disabled>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Project
                    <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></span>
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>

            {/* Food Recipe Management System */}
            <AnimatedCard delay={0.4}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>Food Recipe Management System</CardTitle>
                  <CardDescription>Recipe search + CRUD operations</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="aspect-video relative rounded-md overflow-hidden mb-4 bg-gray-100 dark:bg-gray-700 hover:scale-[1.02] transition-transform duration-500">
                    <Image src="/placeholder.svg" alt="Recipe Project" fill className="object-cover" />
                  </div>

                  <p className="text-gray-700 dark:text-gray-300">
                    Built a responsive recipe manager to store, search, update, and delete recipes with
                    category-based filtering and clean UI design.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="outline">PHP</Badge>
                    <Badge variant="outline">MySQL</Badge>
                    <Badge variant="outline">HTML</Badge>
                    <Badge variant="outline">CSS</Badge>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button variant="outline" className="w-full relative overflow-hidden group" disabled>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Project
                    <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></span>
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>

            {/* Student Result Management System */}
            <AnimatedCard delay={0.5}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>Student Result Management System</CardTitle>
                  <CardDescription>Academic marks management portal</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="aspect-video relative rounded-md overflow-hidden mb-4 bg-gray-100 dark:bg-gray-700 hover:scale-[1.02] transition-transform">
                    <Image src="/placeholder.svg" alt="MarkWebApp" fill className="object-cover" />
                  </div>

                  <p className="text-gray-700 dark:text-gray-300">
                    Developed a system to maintain and update student marks using Java Servlets, JSP, and DAO
                    pattern with MySQL database integration.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="outline">Java</Badge>
                    <Badge variant="outline">JSP</Badge>
                    <Badge variant="outline">Servlets</Badge>
                    <Badge variant="outline">MySQL</Badge>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button variant="outline" className="w-full relative overflow-hidden group" disabled>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Project
                    <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></span>
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>

          </div>
        </div>
      </section>


      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 bg-gray-50 dark:bg-gray-900 relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">Technical Skills</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

            {/* Full-Stack Development */}
            <AnimatedSection direction="up" delay={0.2}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <span className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-2">
                      <span className="text-purple-600 dark:text-purple-300 text-sm font-bold">FS</span>
                    </span>
                    Full-Stack Development
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">Front-End Development</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">Back-End Development</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">Responsive UI Design</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">REST API Integration</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">CRUD Operations</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">Authentication & Sessions</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">Form Handling</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors">MVC Architecture</Badge>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Programming & Frameworks */}
            <AnimatedSection direction="up" delay={0.3}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <span className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-2">
                      <span className="text-blue-600 dark:text-blue-300 text-sm font-bold">DEV</span>
                    </span>
                    Programming & Frameworks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">Java</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">JavaScript</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">React</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">PHP</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">HTML</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">CSS</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">Bootstrap</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">MySQL</Badge>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Databases & Backend */}
            <AnimatedSection direction="up" delay={0.4}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <span className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mr-2">
                      <span className="text-green-600 dark:text-green-300 text-sm font-bold">DB</span>
                    </span>
                    Databases & Backend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">MySQL</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">SQL Queries</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">Database Design</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">DBMS Concepts</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">Joins & Indexing</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">Stored Procedures</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">Backend Logic</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors">Server Handling</Badge>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Core CS */}
            <AnimatedSection direction="up" delay={0.5}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <span className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center mr-2">
                      <span className="text-orange-600 dark:text-orange-300 text-sm font-bold">CS</span>
                    </span>
                    Core Computer Science
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">Object-Oriented Programming</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">Data Structures & Algorithms</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">Operating Systems</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">Computer Networks</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">Problem-Solving (200+ DSA)</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">Software Development Life Cycle</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">DBMS Concepts</Badge>
                    <Badge variant="secondary" className="justify-center py-2 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors">Version Control (Git/GitHub)</Badge>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

          </div>

          {/* Additional Skills Tags */}
          <AnimatedSection delay={0.6}>
            <div className="mt-12 text-center">
              <h3 className="text-xl font-semibold mb-6">Additional Technologies</h3>

              <div className="flex flex-wrap justify-center gap-3">

                <Badge variant="outline" className="px-4 py-2 text-sm bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors">
                  Git
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors">
                  GitHub
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors">
                  VS Code
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 hover:bg-yellow-100 dark:hover:bg-yellow-900/40 transition-colors">
                  Eclipse
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                  Bootstrap
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors">
                  HTML
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800 hover:bg-pink-100 dark:hover:bg-pink-900/40 transition-colors">
                  CSS
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-teal-50 dark:bg-teal-900/20 border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/40 transition-colors">
                  JavaScript
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-800 hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-colors">
                  PHP
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-violet-50 dark:bg-violet-900/20 border-violet-200 dark:border-violet-800 hover:bg-violet-100 dark:hover:bg-violet-900/40 transition-colors">
                  React Tools
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors">
                  MySQL Workbench
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors">
                  REST APIs
                </Badge>

                <Badge variant="outline" className="px-4 py-2 text-sm bg-lime-50 dark:bg-lime-900/20 border-lime-200 dark:border-lime-800 hover:bg-lime-100 dark:hover:bg-lime-900/40 transition-colors">
                  Postman
                </Badge>

              </div>
            </div>
          </AnimatedSection>

        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-16 px-4 bg-white dark:bg-gray-800 relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">Education & Certifications</h2>
          </AnimatedSection>

          <div className="mb-12">
            <AnimatedSection direction="left" delay={0.2}>
              <h3 className="text-2xl font-bold mb-6">Education</h3>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300">

                <div className="flex flex-col md:flex-row justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-semibold">BE, Computer Science & Engineering</h4>
                    <p className="text-purple-600 dark:text-purple-400">
                      Alvas Institute of Engineering & Technology (AIET), Moodbidri
                    </p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">2022 – 2026</p>
                </div>

                <div>
                  <h5 className="font-medium mb-2">Relevant Courses:</h5>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="animate-pulse">
                      Object-Oriented Programming
                    </Badge>
                    <Badge variant="secondary">Data Structures & Algorithms</Badge>
                    <Badge variant="secondary" className="animate-pulse">
                      Database Management Systems
                    </Badge>
                    <Badge variant="secondary">Operating Systems</Badge>
                    <Badge variant="secondary" className="animate-pulse">
                      Computer Networks
                    </Badge>
                    <Badge variant="secondary">Software Development Life Cycle</Badge>
                    <Badge variant="secondary" className="animate-pulse">
                      Web Technologies
                    </Badge>
                    <Badge variant="secondary">Java Programming</Badge>
                  </div>
                </div>

              </div>
            </AnimatedSection>
          </div>

          <div>
            <AnimatedSection direction="right" delay={0.3}>
              <h3 className="text-2xl font-bold mb-6">Certifications & Awards</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300">
                  <h4 className="font-semibold">Salesforce Developer – Agentblazer Champion Program (Trailhead)</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Earned the AgentBlazer Innovator Golden Badge through hands-on Salesforce development modules.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300">
                  <h4 className="font-semibold">Web Application Development using React – Infosys Springboard</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Gained practical knowledge in component-based UI development and modern React workflows.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300">
                  <h4 className="font-semibold">Cloud Computing – NPTEL</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Learned cloud architectures, virtualization, and deployment models through NPTEL coursework.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300">
                  <h4 className="font-semibold">Web Designing Foundation – Infosys Springboard</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Covered fundamentals of responsive web design, HTML, CSS, and UI principles.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300">
                  <h4 className="font-semibold">Java Programming Fundamentals – Infosys Springboard</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Built strong understanding of Java basics, OOP concepts, and programming logic.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 md:col-span-2 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300">
                  <h4 className="font-semibold">Research Paper Publication – I2ITCON 2025</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Published “AI-Driven Innovations in Healthcare” at an international technical conference.
                  </p>
                </div>

              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
            {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-gray-50 dark:bg-gray-900 relative">
        <div className="container mx-auto max-w-4xl relative z-10">

          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">Get in Touch</h2>
          </AnimatedSection>

          <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            Feel free to reach out for opportunities, collaborations, or any queries. I'm happy to connect!
          </p>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-800 dark:bg-gray-950 text-white relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold">Mehek H N</h2>
              <p className="text-gray-400">Software Engineer</p>
            </div>
            <div className="flex space-x-4">
              <Link
                href="https://www.linkedin.com/in/mehekhn/"
                target="_blank"
                className="text-gray-400 hover:text-white transition-colors transform hover:scale-110 duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="https://github.com/Mehek04"
                target="_blank"
                className="text-gray-400 hover:text-white transition-colors transform hover:scale-110 duration-300"
              >
                <Github className="w-5 h-5" />
              </Link>

              <Link
                href="mailto:mehek896@gmail.com"
                className="text-gray-400 hover:text-white transition-colors transform hover:scale-110 duration-300"
              >
                <Mail className="w-5 h-5" />
              </Link>
            </div>
          </div>
          <div className="mt-6 text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} Mehek H N. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
