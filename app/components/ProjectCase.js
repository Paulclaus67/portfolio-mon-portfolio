import StructuredData from "./StructuredData";
import LanguageLink from "./LanguageLink";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projectList, casePath } from "../content";
import { StandaloneDemo } from "./IncidentDemo";
import WorkoutExample from "./WorkoutExample";
import FitGallery from "./FitGallery";
import PixelCheckPreview from "./PixelCheckPreview";
import SitePreview from "./SitePreview";
import CopyAction from "./CopyAction";
import { LinkLine } from "./Links";

export function getProject(slug, en) {
  return projectList(en).find(project => project.key === slug) || notFound();
}

function Architecture({ en, detail }) {
  const flow = en ? [
    ["Web interface", "Choose a priority and assign the ticket."],
    ["ASP.NET Core API", "Receive the change and serve filtered, paginated lists."],
    ["C# services", "Apply the rules for deadlines and status changes."],
    ["SQL", "Link the ticket to a team and an optional owner. Record each change in the activity log."],
  ] : [
    ["Interface web", "Choisir la priorité et attribuer le ticket."],
    ["API ASP.NET Core", "Recevoir la modification et renvoyer les listes filtrées, page par page."],
    ["Services C#", "Appliquer les règles de délai et de changement de statut."],
    ["SQL", "Relier le ticket à un service et, après attribution, à un utilisateur. Consigner chaque changement dans le journal d’activité."],
  ];
  return (
    <>
      <div>
        <h2>{en ? "From a click to SQL" : "Du clic à la base SQL"}</h2>
        <ol className="steps architecture">{flow.map(([name, text]) => <li key={name}><strong>{name}</strong>{text}</li>)}</ol>
        <h2>{en ? "A rule worth testing" : "Une règle à tester"}</h2>
        <p>{detail}</p>
        <p>{en ? "Try changing the priority from critical to high. The deadline moves from 10 am to 1 pm, while the ticket stays with the same person." : "Dans la démo, passer de « Critique » à « Haute » décale l’échéance de 10 h à 13 h. Le responsable doit rester le même."}</p>
      </div>
      <div>
        <StandaloneDemo en={en} />
        <p className="note">{en ? "This simulation runs in your browser. Reload to clear the history." : "Cette simulation tourne dans ton navigateur. L’historique s’efface si tu recharges la page."}</p>
      </div>
    </>
  );
}

export default function ProjectCase({ project, en }) {
  const { key, name, summary, detail, stack, type, url, link, capture } = project;
  const projects = projectList(en);
  const next = projects[(projects.findIndex(p => p.key === key) + 1) % projects.length];
  const home = (en ? "/en#" : "/#") + key;
  return (
    <main className="study" lang={en ? "en" : "fr"}>
      <StructuredData en={en} project={project} />
      <header className="wrap study-nav">
        <a href={home}><ArrowLeft size={18} /> Paul Claus</a>
        <LanguageLink en={en} href={casePath(key, !en)} />
        <CopyAction en={en} />
      </header>
      <div className="workshop">
        <div className="desk-art" aria-hidden="true"><div className="desktop-scene"><span className="monitor">{key === "servance" ? "Servance" : name}</span></div></div>
        <div className="wrap">
          <span className="tag">{type}</span>
          <h1 className="display">{name}</h1>
          <p>{summary}</p>
          <p className="tech">{stack}</p>
          {url && <LinkLine href={url}>{link}</LinkLine>}
        </div>
      </div>
      <section className="wrap study-body">
        {key === "pixelcheck" ? <>
          <div>
            <h2>{en ? "How do I know the click worked?" : "Comment savoir si le clic a fonctionné ?"}</h2>
            <p>{en ? "I asked PixelCheck to open the installation guide on playwright.dev. The model chose the Docs link. I wanted to check that the new page actually showed the word “Installation”." : "Sur playwright.dev, j’ai demandé à PixelCheck d’ouvrir le guide d’installation. Le modèle a choisi le lien « Docs ». Mon critère de réussite était de retrouver le mot « Installation » sur la page d’arrivée."}</p>
            <p>{en ? "The first run revealed a timing issue. The URL changed before the content did, so the agent went back. I added a check that waits for the page content to update before the next decision." : "Au premier essai, l’adresse a changé avant le contenu. L’agent voyait encore l’accueil et a fait demi-tour. J’ai donc ajouté une attente pour laisser le temps à la nouvelle page de s’afficher avant la décision suivante."}</p>
            <p>{en ? "Playwright checks the visible text independently of the model. The report keeps each screenshot and marks the click target. When there isn’t enough evidence, the result stays open for review." : "Playwright vérifie le texte visible indépendamment de la réponse du modèle. Le rapport conserve chaque capture et indique où l’agent a cliqué. Si les éléments manquent pour conclure, le test reste à vérifier."}</p>
          </div>
          <PixelCheckPreview en={en} report />
          <div>
            <h2>{en ? "What the model can do" : "Ce que je confie au modèle"}</h2>
            <p>{detail}</p>
            <p>{en ? "I use Gemma 4 on Cloudflare and Qwen3-VL locally. Both choose from a list of permitted actions. I keep logins, purchases and form submissions out of scope." : "J’utilise Gemma 4 sur Cloudflare et Qwen3-VL en local. Les deux choisissent parmi les actions que j’autorise. J’ai exclu les connexions aux comptes, les achats et l’envoi de formulaires."}</p>
            <p>{en ? "The TEMPO demo replays a recorded test. A transparent layer intercepted clicks. Changing the cursor failed, but disabling pointer events on the layer restored the cart button in the test store." : "La démo TEMPO rejoue un test enregistré. Une couche transparente bloquait le panier. Changer le curseur n’a rien résolu. En désactivant les événements de souris sur cette couche, Playwright a pu ajouter la paire au panier de la boutique fictive."}</p>
          </div>
          <PixelCheckPreview en={en} />
        </> : key === "incidentflow" ? <Architecture en={en} detail={detail} /> : key === "fitforge" ? <>
          <div>
            <h2>{en ? "Back to the right set" : "Reprendre à la bonne série"}</h2>
            <p>{en ? "Between two sets I want to put my phone down. When I come back, the most useful thing on screen is the next exercise." : "Entre deux séries, je veux pouvoir poser mon téléphone. En le reprenant, la première chose que je cherche, c’est l’exercice qui m’attend."}</p>
            <p>{detail}</p>
            <WorkoutExample en={en} />
          </div>
          <FitGallery en={en} />
        </> : <>
          <div>
            <h2>{en ? "Two sides of a booking" : "Les deux côtés d’une réservation"}</h2>
            <p>{en ? "A guest needs to find dates and prices. The home page takes them directly to that information." : "Côté voyageurs, les deux premières questions sont simples. La maison est-elle libre ce week-end ? À quel prix ? J’ai placé l’accès aux tarifs et aux disponibilités dès l’accueil."}</p>
            <p>{detail}</p>
            <p>{en ? "With WordPress the owner can block a weekend without editing the page layout." : "Côté propriétaire, bloquer un week-end se fait depuis le calendrier, sans toucher à la mise en page."}</p>
          </div>
          <SitePreview capture={capture} en={en} />
        </>}
      </section>
      <footer className="wrap study-nav">
        <a href={home}><ArrowLeft size={18} /> {en ? "All projects" : "Tous les projets"}</a>
        <a href={casePath(next.key, en)}>{next.name}<ArrowRight size={18} /></a>
      </footer>
    </main>
  );
}
