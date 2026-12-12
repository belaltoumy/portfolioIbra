import domainkom from './domainkom'
import maxBuildOne from './max-build-one'
import sajil from './sajil'
import snova from './snova'
import influencersForHumanity from './influencers-for-humanity'
import yoliz from './yoliz'
import amc from './amc'
import idlibParalympicGames from './idlib-paralympic-games'
import type { Project } from '../../types/content'

// This array controls the order on the home page.
export const projects: Project[] = [sajil, yoliz, snova, maxBuildOne, domainkom, influencersForHumanity, amc, idlibParalympicGames]

export const projectRoutes = projects.map(project => `/projects/${project.slug}`)
