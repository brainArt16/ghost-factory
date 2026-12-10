/**
 * Shared Remix Icon re-exports for Ghoslar UI
 */

import type { RemixiconComponentType } from '@remixicon/react';

export type RemixIcon = RemixiconComponentType;

export {
  RiSunLine,
  RiSunFill,
  RiDashboardLine,
  RiMap2Line,
  RiBrainLine,
  RiCpuLine,
  RiLineChartLine,
  RiBarChart2Line,
  RiSettings3Line,
  RiLogoutBoxRLine,
  RiAlertLine,
  RiAlarmWarningLine,
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiPlayFill,
  RiPauseFill,
  RiStopFill,
  RiFlashlightLine,
  RiBatteryChargeLine,
  RiHeartPulseLine,
  RiSparklingLine,
  RiCheckboxBlankCircleFill,
  RiFireLine,
  RiMoonLine,
  RiRobotLine,
  RiRobot2Line,
  RiUserLine,
  RiPaletteLine,
  RiBankCardLine,
  RiBox3Line,
  RiSaveLine,
  RiInformationLine,
  RiDeleteBinLine,
  RiCheckLine,
  RiLockLine,
  RiShieldKeyholeLine,
  RiSmartphoneLine,
  RiVolumeUpLine,
  RiLightbulbLine,
  RiPhoneLine,
  RiCalendarLine,
  RiFilePdfLine,
  RiCameraLine,
  RiPuzzleLine,
  RiBaseStationLine,
  RiCompassLine,
  RiLayoutGridLine,
  RiBubbleChartLine,
  RiToolsLine,
  RiMagicLine,
  RiEyeLine,
  RiTempHotLine,
  RiAddLine,
  RiCloseLine,
} from '@remixicon/react';

import {
  RiSunLine,
  RiBatteryChargeLine,
  RiFlashlightLine,
  RiSettings3Line,
  RiBox3Line,
} from '@remixicon/react';

/** Icons for inverter / legacy machine types */
export const machineTypeIcons: Record<string, RemixIcon> = {
  string: RiSunLine,
  hybrid: RiBatteryChargeLine,
  storage: RiFlashlightLine,
  motor: RiSettings3Line,
  conveyor: RiBox3Line,
  lamp: RiSunLine,
};
