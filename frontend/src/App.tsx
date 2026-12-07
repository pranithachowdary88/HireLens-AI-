import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  BrainCircuit,
  LayoutDashboard,
  UserRound,
  TrendingUp,
  ChartNoAxesColumn,
  Target,
  Layers,
  Building2,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  GraduationCap,
  Code2,
  FolderKanban,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
} from "recharts";

import "./App.css";

import Assessment from "./assessment";

import {
  defaultStudentForm,
} from "./assessment";

import type {
  StudentForm,
  AssessmentData,
} from "./assessment";

const STORAGE_KEY = "placify_student_assessment";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Profile", icon: UserRound },
  { name: "Placement Prediction", icon: TrendingUp },
  { name: "Skill Assessment", icon: ChartNoAxesColumn },
  { name: "Improvement Plan", icon: Target },
  { name: "Projects", icon: Layers },
  { name: "Company Insights", icon: Building2 },
];

function loadAssessment(): AssessmentData | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) as AssessmentData : null;
  } catch {
    return null;
  }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Dashboard");

  const [assessmentData, setAssessmentData] =
    useState<AssessmentData | null>(loadAssessment);

  useEffect(() => {
    if (assessmentData) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(assessmentData)
      );
    }
  }, [assessmentData]);

  function handleAssessmentComplete(data: AssessmentData) {
    setAssessmentData(data);
    setActive("Dashboard");
  }

  function openAssessment() {
    setActive("Skill Assessment");
  }

  const student = assessmentData?.form;

  const technicalScore = student
    ? Math.round(
        (student.coding_skills +
          student.dsa_score +
          student.ml_knowledge) / 3
      )
    : 0;

  const skills = student
    ? [
        { skill: "Coding", score: student.coding_skills },
        { skill: "DSA", score: student.dsa_score },
        { skill: "Aptitude", score: student.aptitude_score },
        {
          skill: "Communication",
          score: student.communication_skills,
        },
        { skill: "ML", score: student.ml_knowledge },
        {
          skill: "Projects",
          score: Math.min(student.projects_count * 20, 100),
        },
      ]
    : [];

  const recommendations = assessmentData?.recommendations ?? [];

  return (
    <div className="app-shell">

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <BrainCircuit size={30} />
          </div>

          <div>
            <h2>HireLens AI</h2>
            <p>Placement Intelligence</p>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav className="navigation">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => setActive("Settings")}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <button
            className="nav-item"
            onClick={() => {
              setAssessmentData(null);
              localStorage.removeItem(STORAGE_KEY);
              setActive("Dashboard");
            }}
          >
            <LogOut size={20} />
            <span>Reset Profile</span>
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="main-area">

        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={27} />
          </button>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search anything..."
                onChange={(event) => {
                  const value = event.target.value.toLowerCase();

                  const matched = navItems.find((item) =>
                    item.name.toLowerCase().includes(value)
                  );

                  if (matched) setActive(matched.name);
                }}
              />
            </div>

            <button className="notification" title="Notifications">
              <Bell size={21} />
              <span />
            </button>

            <div className="avatar">P</div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="dashboard-content">

          {(active === "Skill Assessment" ||
            active === "Placement Prediction") && (
            <Assessment
              initialForm={student ?? defaultStudentForm}
              onAssessmentComplete={handleAssessmentComplete}
            />
          )}

          {active === "Dashboard" && (
            <>
              {/* WELCOME */}
              <section className="welcome">
                <div>
                  <h1>
                    Welcome Back, <span>Student!</span> 👋
                  </h1>

                  <p>
                    Track your skills, analyse your profile and prepare
                    smarter with HireLens AI.
                  </p>
                </div>

                <div className="welcome-decoration">
                  <img
                    src="/placify.png"
                    alt="AI robot working on laptop"
                    className="robot-image"
                  />
                </div>
              </section>

              {!assessmentData && (
                <div className="panel">
                  <PanelHeading title="Complete Your Student Profile" />

                  <p className="panel-subtitle">
                    Enter your CGPA, skills, projects and experience to
                    generate your personalised placement dashboard.
                  </p>

                  <button
                    className="assessment-submit"
                    onClick={openAssessment}
                  >
                    Enter Student Details
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              )}

              {/* STAT CARDS */}
              <section className="stats-grid">

                <StatCard
                  title="CGPA"
                  value={
                    student ? student.cgpa.toFixed(2) : "--"
                  }
                  detail="Academic performance · Click to edit"
                  icon={<GraduationCap />}
                  color="purple"
                  onClick={openAssessment}
                />

                <StatCard
                  title="Readiness Score"
                  value={
                    assessmentData
                      ? `${assessmentData.readinessScore}%`
                      : "--"
                  }
                  detail="Rule-based preparation score"
                  icon={<Target />}
                  color="pink"
                  onClick={openAssessment}
                />

                <StatCard
                  title="Technical Skills"
                  value={
                    assessmentData ? `${technicalScore}%` : "--"
                  }
                  detail="Coding, DSA and ML average"
                  icon={<Code2 />}
                  color="blue"
                  onClick={openAssessment}
                />

                <StatCard
                  title="Projects"
                  value={
                    student ? String(student.projects_count) : "--"
                  }
                  detail="Completed projects · Click to edit"
                  icon={<FolderKanban />}
                  color="orange"
                  onClick={openAssessment}
                />

              </section>

              {assessmentData && (
                <>
                  {/* READINESS AND PREDICTION */}
                  <section className="two-column">

                    <div className="panel readiness-panel">
                      <PanelHeading title="Placement Readiness" />

                      <div className="readiness-content">
                        <ProgressRing
                          value={assessmentData.readinessScore}
                          label="Ready"
                        />

                        <div className="readiness-details">
                          <span className="status-pill">
                            {assessmentData.readinessScore >= 75
                              ? "Strong"
                              : assessmentData.readinessScore >= 50
                              ? "Moderate"
                              : "Needs Improvement"}
                          </span>

                          <h3>Your preparation overview</h3>

                          <p>
                            <CheckCircle2 size={17} />
                            Academic score: {student!.cgpa}/10
                          </p>

                          <p>
                            <CheckCircle2 size={17} />
                            Technical skills: {technicalScore}%
                          </p>

                          <p>
                            <CheckCircle2 size={17} />
                            Projects: {student!.projects_count}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="panel">
                      <PanelHeading title="Experimental ML Prediction" />

                      <div className="placement-content">
                        <ProgressRing
                          value={Math.max(
                            0,
                            Math.min(
                              100,
                              assessmentData.result
                                .experimental_model_score
                            )
                          )}
                          label="Model score"
                        />

                        <div className="legend">
                          <p>
                            Predicted status:
                          </p>

                          <h3>
                            {assessmentData.result.predicted_status}
                          </h3>

                          <p className="panel-subtitle">
                            Experimental model output, not a validated
                            placement probability.
                          </p>
                        </div>
                      </div>
                    </div>

                  </section>

                  {/* DYNAMIC CHARTS */}
                  <section className="two-column chart-grid">

                    <div className="panel">
                      <PanelHeading title="Your Skill Distribution" />

                      <p className="panel-subtitle">
                        Based on your assessment responses
                      </p>

                      <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={skills}>
                            <CartesianGrid
                              stroke="#33234b"
                              strokeDasharray="3 3"
                            />

                            <XAxis
                              dataKey="skill"
                              stroke="#b8a6d0"
                            />

                            <YAxis
                              domain={[0, 100]}
                              stroke="#b8a6d0"
                            />

                            <Tooltip
                              contentStyle={{
                                background: "#1b1030",
                                border: "1px solid #873bcb",
                                borderRadius: 10,
                                color: "white",
                              }}
                            />

                            <Bar
                              dataKey="score"
                              fill="#a855f7"
                              radius={[7, 7, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="panel">
                      <PanelHeading title="Skill Analysis" />

                      <p className="panel-subtitle">
                        Your personal skill profile
                      </p>

                      <div className="radar-container">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart data={skills}>
                            <PolarGrid stroke="#49335f" />

                            <PolarAngleAxis
                              dataKey="skill"
                              tick={{
                                fill: "#d8c9ed",
                                fontSize: 11,
                              }}
                            />

                            <Radar
                              dataKey="score"
                              stroke="#c084fc"
                              fill="#9333ea"
                              fillOpacity={0.4}
                            />

                            <Tooltip />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                  </section>

                  {/* SKILL PROGRESS */}
                  <section className="panel">
                    <PanelHeading title="Your Skill Progress" />

                    <div className="skill-list">
                      {skills.map((item) => (
                        <div
                          className="skill-row"
                          key={item.skill}
                        >
                          <div className="skill-label">
                            <span>{item.skill}</span>
                            <b>{item.score}%</b>
                          </div>

                          <div className="progress-track">
                            <div
                              className="progress-fill"
                              style={{
                                width: `${item.score}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* PERSONALIZED RECOMMENDATIONS */}
                  <section className="panel">
                    <PanelHeading title="Recommended Actions" />

                    <div className="recommendation-grid">
                      {recommendations.map((item, index) => (
                        <Recommendation
                          key={index}
                          title={`Priority ${index + 1}`}
                          description={item}
                        />
                      ))}
                    </div>
                  </section>

                  <button
                    className="assessment-submit"
                    onClick={openAssessment}
                  >
                    Update My Assessment
                    <ArrowUpRight size={18} />
                  </button>
                </>
              )}

              <footer>
                HireLens AI · AI-Powered Placement Intelligence
              </footer>
            </>
          )}

          {active === "My Profile" && (
            <ProfilePage
              student={student}
              onEdit={openAssessment}
            />
          )}

          {active === "Improvement Plan" && (
            <div className="panel">
              <PanelHeading title="Your Improvement Plan" />

              {assessmentData ? (
                recommendations.map((item, index) => (
                  <div className="recommendation-item" key={index}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </div>
                ))
              ) : (
                <p>Complete your assessment to generate an improvement plan.</p>
              )}

              <button
                className="assessment-submit"
                onClick={openAssessment}
              >
                Update Assessment
              </button>
            </div>
          )}

          {active === "Projects" && (
            <div className="panel">
              <PanelHeading title="Project Overview" />

              <h2>
                {student ? student.projects_count : 0} Projects
              </h2>

              <p className="panel-subtitle">
                Enter or update your project count in your student assessment.
              </p>

              <button
                className="assessment-submit"
                onClick={openAssessment}
              >
                Update Project Details
              </button>
            </div>
          )}

          {active === "Company Insights" && (
            <div className="panel">
              <PanelHeading title="Company Insights" />

              <p>
                Company-specific placement insights will be added in
                a future version.
              </p>
            </div>
          )}

          {active === "Settings" && (
            <div className="panel">
              <PanelHeading title="Settings" />

              <p>Manage your HireLensAI student profile.</p>

              <button
                className="assessment-submit"
                onClick={() => {
                  setAssessmentData(null);
                  localStorage.removeItem(STORAGE_KEY);
                  setActive("Dashboard");
                }}
              >
                Reset Student Data
              </button>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

/* STAT CARD */

function StatCard({
  title,
  value,
  detail,
  icon,
  color,
  onClick,
}: {
  title: string;
  value: string;
  detail: string;
  icon: ReactNode;
  color: string;
  onClick: () => void;
}) {
  return (
    <div
      className={`stat-card ${color}`}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
      title="Click to update your assessment"
    >
      <div className="stat-icon">{icon}</div>

      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{detail}</span>
      </div>

      <ArrowUpRight className="stat-arrow" size={18} />
    </div>
  );
}

/* PANEL HEADING */

function PanelHeading({ title }: { title: string }) {
  return (
    <div className="panel-heading">
      <h2>{title}</h2>
      <span className="heading-indicator" />
    </div>
  );
}

/* PROGRESS RING */

function ProgressRing({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div
      className="progress-ring"
      style={{
        background: `conic-gradient(#c026f5 ${
          safeValue * 3.6
        }deg, #34204e 0deg)`,
      }}
    >
      <div className="ring-inner">
        <strong>{Math.round(safeValue)}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

/* RECOMMENDATION CARD */

function Recommendation({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="recommendation">
      <div className="recommendation-icon">
        <Target size={21} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

/* PROFILE PAGE */

function ProfilePage({
  student,
  onEdit,
}: {
  student: StudentForm | undefined;
  onEdit: () => void;
}) {
  if (!student) {
    return (
      <div className="panel">
        <PanelHeading title="My Profile" />
        <p>Complete your assessment to create your student profile.</p>

        <button className="assessment-submit" onClick={onEdit}>
          Create Profile
        </button>
      </div>
    );
  }

  return (
    <div className="panel">
      <PanelHeading title="My Student Profile" />

      <div className="skill-list">
        <p><b>Branch:</b> {student.branch}</p>
        <p><b>CGPA:</b> {student.cgpa}</p>
        <p><b>Active Backlogs:</b> {student.backlogs}</p>
        <p><b>Internships:</b> {student.internships}</p>
        <p><b>Projects:</b> {student.projects_count}</p>
        <p><b>Certifications:</b> {student.certifications}</p>
        <p><b>Hackathons:</b> {student.hackathons}</p>
        <p>
          <b>Open Source Contributions:</b>{" "}
          {student.open_source_contributions}
        </p>
      </div>

      <button className="assessment-submit" onClick={onEdit}>
        Edit My Profile
      </button>
    </div>
  );
}

export default App;
