import ProjectCase, { getProject } from "../../../components/ProjectCase";
import { projectList, pageMeta } from "../../../content";

export function generateStaticParams() {
  return projectList(true).map(({key}) => ({ slug: key }));
}

export async function generateMetadata({ params }) {
  return pageMeta(true, getProject((await params).slug, true));
}

export default async function Page({ params }) {
  return <ProjectCase project={getProject((await params).slug, true)} en={true} />;
}
