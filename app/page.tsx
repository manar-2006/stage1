
import IslamicDashboard from '@/app/pages/page1'
import QiraatGrid from '@/app/pages/page2'

export default function Navigation() {
  return (
    <nav className="flex justify-center gap-4 p-4 bg-white text-black">
       <IslamicDashboard/>
      <QiraatGrid />
      
      
    </nav>
  );
}