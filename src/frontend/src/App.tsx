import ProgressTrackingScreen from "@/components/ProgressTrackingScreen";

export default function App() {
  return (
    <div className="dark">
      <ProgressTrackingScreen
        todayCount={3}
        weeklyHistory={[true, true, false, true, true, false, true]}
        dynamicMessage="You showed up for yourself today. That's the whole point."
      />
    </div>
  );
}
