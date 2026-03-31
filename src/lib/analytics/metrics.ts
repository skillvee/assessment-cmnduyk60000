import { db } from '../db';

export const GUARDRAILS = {
  MSI_MAX_DROP: -0.01, // 1% threshold
};

export async function getExperimentHealth(experimentId: string) {
  const metrics = await db.metric.findMany({
    where: { experimentId }
  });

  const msi = metrics.find(m => m.name === 'MSI');
  const tts = metrics.find(m => m.name === 'TTS');

  return {
    isSafeToShip: msi ? msi.value > GUARDRAILS.MSI_MAX_DROP : false,
    msiDelta: msi?.value || 0,
    ttsDelta: tts?.value || 0,
    recommendation: msi && msi.value < GUARDRAILS.MSI_MAX_DROP 
      ? 'BLOCK: MSI Guardrail Breach' 
      : 'PROCEED: Metrics within safe range'
  };
}