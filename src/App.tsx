import { TopNav } from './components/ui/TopNav';
import { BottomBar } from './components/ui/BottomBar';
import { Sidebar } from './components/ui/Sidebar';
import { SearchModal } from './components/ui/SearchModal';
import { AtlasCanvas } from './components/scene/AtlasCanvas';

export default function App() {
  return (
    <div className="w-screen h-screen flex flex-col bg-void text-desert overflow-hidden">
      <TopNav />
      <main className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
        <div className="flex-1 h-full relative">
          <AtlasCanvas />
        </div>
        <Sidebar />
      </main>
      <BottomBar />
      <SearchModal />
    </div>
  );
}
