import type { ReactNode } from 'react';
import { TestMathTool } from './TestMath';
import { GradesTool } from './Grades';
import { LungTool } from './Lung';
import { CervicalTool } from './Cervical';
import { CrcTool } from './Crc';
import { BpTool, GlucoseTool, StatinTool } from './Cardio';
import { PrepTool } from './Prep';
import { AuditTool, TobaccoTool } from './Behavior';
import { BoneTool, FallsTool } from './Aging';

export const TOOLS: Record<string, () => ReactNode> = {
  testmath: () => <TestMathTool />,
  grades: () => <GradesTool />,
  lung: () => <LungTool />,
  cervical: () => <CervicalTool />,
  crc: () => <CrcTool />,
  bp: () => <BpTool />,
  statin: () => <StatinTool />,
  glucose: () => <GlucoseTool />,
  prep: () => <PrepTool />,
  auditc: () => <AuditTool />,
  tobacco: () => <TobaccoTool />,
  bone: () => <BoneTool />,
  falls: () => <FallsTool />,
};
