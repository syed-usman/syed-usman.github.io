// Open-source projects, shown on /projects/, on Home and (as a list) on the Work page.
// Keep in sync with the profile README in the syed-usman/syed-usman repo.
import deckhandLogo from './assets/projects/deckhand-logo.svg';
import deckhandShot from './assets/projects/deckhand.png';
import headroomLogo from './assets/projects/headroom-logo.png';
import headroomShot from './assets/projects/headroom.png';
import jhubLogo from './assets/projects/jupyterhub-dashboard-logo.svg';
import jhubShot from './assets/projects/jupyterhub-dashboard.png';
import k8sLogo from './assets/projects/kubernetes-infra-logo.svg';
import k8sShot from './assets/projects/kubernetes-infra.png';

export interface Project {
  id: string;
  name: string;
  short?: string; // for the small cards on Home
  logo: ImageMetadata;
  shot: ImageMetadata;
  shotAlt: string;
  tagline: string;
  text: string;
  tags: string[];
  site: string;
  siteLabel: string;
  repo: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'kubernetes-infra',
    name: 'kubernetes-infra',
    logo: k8sLogo,
    shot: k8sShot,
    shotAlt: 'Architecture of kubernetes-infra: Traefik with the Gateway API in front of Grafana, Prometheus, Alertmanager, Loki and an autoscaled app, in a kind cluster',
    tagline: 'A production-style Kubernetes platform on your laptop, in one command.',
    text: 'One make up gives you a kind cluster with the Gateway API, Prometheus, Grafana, Loki and Alloy, wired together the way a real platform is, plus a reusable, tested Helm chart for your own services.',
    tags: ['Kubernetes', 'Helm', 'Gateway API', 'Prometheus', 'Grafana', 'Loki'],
    site: 'https://syed-usman.github.io/kubernetes-infra/',
    siteLabel: 'Website',
    repo: 'https://github.com/syed-usman/kubernetes-infra',
  },
  {
    id: 'jupyterhub-dashboard',
    name: 'JupyterHub Kubernetes Dashboard',
    short: 'JupyterHub Dashboard',
    logo: jhubLogo,
    shot: jhubShot,
    shotAlt: 'The JupyterHub Kubernetes Dashboard: running user servers, node usage, spawn times and what needs attention',
    tagline: 'An operations dashboard for JupyterHub on Kubernetes.',
    text: 'Who is running what, what each server costs your nodes, what the chart’s own components are doing and what needs attention, on one page inside the hub. Ten lines of config and one helm install; read-only by design.',
    tags: ['Kubernetes', 'JupyterHub', 'Helm', 'Python'],
    site: 'https://syed-usman.github.io/jupyterhub-kubernetes-dashboard/',
    siteLabel: 'Live demo',
    repo: 'https://github.com/syed-usman/jupyterhub-kubernetes-dashboard',
  },
  {
    id: 'headroom',
    name: 'Headroom',
    logo: headroomLogo,
    shot: headroomShot,
    shotAlt: 'Headroom’s ledger of what fills a Mac’s “System Data”, with what each item would cost to rebuild',
    tagline: 'Find out what “System Data” on your Mac really is, and get the space back safely.',
    text: 'A native macOS app and command-line tool that breaks down the space macOS won’t explain, shows what each cleanup would cost to rebuild, and keeps everything it removes for 7 days so you can undo it.',
    tags: ['macOS', 'Swift', 'APFS', 'CLI'],
    site: 'https://syed-usman.github.io/headroom/',
    siteLabel: 'Website',
    repo: 'https://github.com/syed-usman/headroom',
  },
  {
    id: 'deckhand',
    name: 'Deckhand',
    logo: deckhandLogo,
    shot: deckhandShot,
    shotAlt: 'Deckhand on a Steam Deck: Claude Code asking to edit a file, answered with the controller’s buttons',
    tagline: 'Claude Code on a Steam Deck, with no keyboard.',
    text: 'Hold a trigger and say what you want; Claude Code does it and you approve with A. Voice is transcribed on the Deck, a side panel follows Claude’s plan, limits and CI, and a chime says when it’s done.',
    tags: ['Steam Deck', 'Electron', 'Claude Code', 'Whisper'],
    site: 'https://syed-usman.github.io/deckhand/',
    siteLabel: 'Website',
    repo: 'https://github.com/syed-usman/deckhand',
  },
];
