import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  link: string;
  icon?: string; 
}

export default function ProjectCard({ title, description, link, icon }: ProjectCardProps) {
  return (
    <div className="relative rounded-xl border border-stroke bg-background p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition">
      
      <div className="flex items-center gap-3 mb-4">
        {icon && (
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-background/10 border border-stroke overflow-hidden">
            <img
              src={icon}
              alt={`${title} icon`}
              className="w-4/5 h-4/5 object-contain"
            />
          </div>
        )}
        <h3 className="text-xl font-semibold text-headline">{title}</h3>
      </div>

      <p className="text-headline flex-grow">{description}</p>

      <Link
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block px-4 py-2 rounded-full border border-paragraph text-paragraph hover:bg-paragraph hover:text-background"
      >
        View Project
      </Link>
    </div>
  );
}