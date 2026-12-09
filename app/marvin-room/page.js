import MarvinRoomClient from './MarvinRoomClient';

export const metadata = {
  title: { absolute: 'Marvin Room | Myrie HQ' },
  robots: { index: false, follow: false },
  description: 'Agent operations, voice command capture, and local automation room.',
};

export default function MarvinRoomPage() {
  return <MarvinRoomClient />;
}
