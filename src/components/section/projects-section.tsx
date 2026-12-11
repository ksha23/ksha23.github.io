import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA, type Project } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

function SectionPill({ label }: { label: string }) {
    return (
        <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                <span className="text-background text-sm font-medium">{label}</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
    );
}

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
                    />
                </BlurFade>
            ))}
        </div>
    );
}

export default function ProjectsSection() {
    return (
        <div className="flex min-h-0 flex-col gap-y-8">
            <SectionPill label="Projects" />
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
