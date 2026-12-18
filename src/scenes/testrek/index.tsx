import React from 'react';
import { SceneProps } from '../../components/SceneShell';
import {
  Scene01Hook,
  Scene02BrandReveal,
  Scene03AssessmentCbt,
  Scene04AssessmentPrograms,
  Scene05CustomAssess,
} from './TestrekScenesPart1';
import {
  Scene06OptimaTech,
  Scene07CatalystTraining,
  Scene08WhyChooseUs,
  Scene09TrustedProof,
  Scene10CtaOutro,
} from './TestrekScenesPart2';

export const TESTREK_PROMO_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-brand-reveal': Scene02BrandReveal,
  '03-assessment-cbt': Scene03AssessmentCbt,
  '04-assessment-programs': Scene04AssessmentPrograms,
  '05-custom-assess': Scene05CustomAssess,
  '06-optima-tech': Scene06OptimaTech,
  '07-catalyst-training': Scene07CatalystTraining,
  '08-why-choose-us': Scene08WhyChooseUs,
  '09-trusted-proof': Scene09TrustedProof,
  '10-cta-outro': Scene10CtaOutro,
};
