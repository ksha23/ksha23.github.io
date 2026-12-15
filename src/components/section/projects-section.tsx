import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA, type Project } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

function ProjectGrid({ projects, delayOffset }: { projects: Project[]; delayOffset: number }) {
    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, id) => (
                <BlurFade
                    key={project.title}
                    delay={BLUR_FADE_DELAY * delayOffset + id * 0.05}
                    className="h-full"
                >
                    <ProjectCard
                        href={project.href}
                        title={project.title}
                        description={project.description}
                        tags={project.technologies}
                        image={project.image}
                        video={project.video}
                        links={project.links}
                        status={project.status}
                    />
                </BlurFade>
            ))}
        </div>
    );
}

export default function ProjectsSection() {
    return (
        <div className="flex min-h-0 flex-col gap-y-6">
            <h2 className="text-xl font-bold">Projects</h2>
            <div className="flex flex-col gap-y-4">
                <h3 className="text-lg font-semibold">Research and simulation</h3>
                <ProjectGrid projects={DATA.researchProjects} delayOffset={12} />
            </div>
            <div className="flex flex-col gap-y-4">
                <h3 className="text-lg font-semibold">Side projects</h3>
                <ProjectGrid projects={DATA.sideProjects} delayOffset={14} />
            </div>
        </div>
    );
}
