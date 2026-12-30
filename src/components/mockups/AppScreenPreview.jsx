import { useState } from 'react';
import { PhoneMockup } from './PhoneMockup';
import { DashboardScreen } from './DashboardScreen';
import { WalletScreen } from './WalletScreen';
import { RoomScreen } from './RoomScreen';
import { MemberScreen } from './MemberScreen';
import { NumberPulseScreen } from './NumberPulseScreen';
import { NumberSelectionScreen } from './NumberSelectionScreen';
import { screenshots } from '../../data/screenshots';

const screenMap = {
  dashboard: DashboardScreen,
  wallet: WalletScreen,
  rooms: RoomScreen,
  members: MemberScreen,
  'number-pulse': NumberPulseScreen,
  'number-selection': NumberSelectionScreen,
};

export function AppScreenPreview({
  screen = 'dashboard',
  variant = 'dark',
  className = '',
  alt,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const config = screenshots.find((s) => s.id === screen || s.fallback === screen);
  const useScreenshot = Boolean(config && config.available && config.image && !imgFailed);
  const FallbackComponent = screenMap[config?.fallback || screen] || DashboardScreen;

  return (
    <PhoneMockup variant={variant} showStatusBar={!useScreenshot} className={className}>
      {useScreenshot ? (
        <img
          src={config.image}
          alt={alt || `CircleNest ${config.title} screen`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain bg-[#FAF9FD]"
        />
      ) : (
        <FallbackComponent />
      )}
    </PhoneMockup>
  );
}
