import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Opol Tourism",
  category: "Web / App",
  heroImg: "/projects/opol-tourism/landing.png",
  tagline:
    "A web and mobile platform that connects tourists, tour guides, local providers and barangays to promote tourism in Opol, Misamis Oriental.",
  year: "2026",
  stack: ["HTML", "CSS", "JavaScript"],
  screens: [
    { label: "Landing Page", src: "/projects/opol-tourism/landing.png" },
    { label: "Admin Dashboard", src: "/projects/opol-tourism/admin.png" },
    { label: "Barangay Dashboard", src: "/projects/opol-tourism/barangay.png" },
    { label: "Tourist Dashboard (Mobile)", src: "/projects/opol-tourism/tourist.jpg", mobile: true },
    { label: "Tour Guide Dashboard", src: "/projects/opol-tourism/tour-guide.jpg" },
    { label: "Local Provider Dashboard", src: "/projects/opol-tourism/local-provider.jpg" },
  ],
  features: [
    "Landing page that showcases tourist spots and information in Opol.",
    "Separate dashboards for admin, barangay, tourist, tour guide and local provider.",
    "Mobile-friendly dashboard for tourists on the go.",
  ],
  impact: [
    "Helps visitors find places to go and people to guide them in Opol.",
    "Gives barangays and local providers a way to reach tourists.",
    "Promotes local tourism in the community.",
  ],
  links: {
    repo: "https://github.com/Ngarddex",
  },
};

export default function OpolTourismDetail({ onClose, mode }) {
  return <ProjectCaseLayout project={project} onClose={onClose} closeLabel={mode === "modal" ? "Close" : "Back to Home"} mode={mode} />;
}