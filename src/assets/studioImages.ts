import heroCenterpieceImg from "./images/hero-centerpiece.jpg";
import serviceAiImg from "./images/service-ai.jpg";
import serviceSecurityImg from "./images/service-security.jpg";
import serviceWebImg from "./images/service-web.jpg";
import serviceInfraImg from "./images/service-infra.jpg";
import studioAboutImg from "./images/studio-about.jpg";

export const HERO_CENTERPIECE_IMG = heroCenterpieceImg;
export const SERVICE_AI_IMG = serviceAiImg;
export const SERVICE_SECURITY_IMG = serviceSecurityImg;
export const SERVICE_WEB_IMG = serviceWebImg;
export const SERVICE_INFRA_IMG = serviceInfraImg;
export const STUDIO_ABOUT_IMG = studioAboutImg;

export const STUDIO_IMAGES = {
  heroCenterpiece: heroCenterpieceImg,
  ai: serviceAiImg,
  security: serviceSecurityImg,
  web: serviceWebImg,
  infra: serviceInfraImg,
  studioAbout: studioAboutImg,
} as const;
