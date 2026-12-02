import GifProvider from "@/components/GifProvider";
import MusicPlayer from "@/components/MusicPlayer/MusicPlayer";
import Navbar from "@/components/Navbar/Navbar";
import HideUi from "@/components/MusicPlayer/_components/HideUi";

export default function Home() {
  return (
    <GifProvider>
      <HideUi>
        <Navbar />
        <MusicPlayer />
      </HideUi>
    </GifProvider>
  );
}
