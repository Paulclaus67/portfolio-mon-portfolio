import ProjectCase, { getProject } from "../../../components/ProjectCase";
import { projectList, pageMeta } from "../../../content";

export function generateStaticParams() {
  return projectList(false).map(({key}) => ({ slug: key }));
}

export async function generateMetadata({ params }) {
  return pageMeta(false, getProject((await params).slug, false));
}

export default async function Page({ params }) {
  return <ProjectCase project={getProject((await params).slug, false)} en={false} />;
}
