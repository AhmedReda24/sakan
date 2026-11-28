 import SmoothScrollProvider from "./components/shared/SmoothScrollProvider";
import Navbar from "./components/shared/Navbar";

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAFAF5] text-[#193D34]">
        <Navbar />
        <main className="pt-32 px-6 text-center min-h-[150vh]">
          <p className="text-lg text-[#68766F]">
            Navbar & Smooth Scroll are ready! (جرب تعمل Scroll عشان تشوف الـ Navbar بيتحول لـ Pill)
          </p>
        </main>
      </div>
    </SmoothScrollProvider>
  );
}