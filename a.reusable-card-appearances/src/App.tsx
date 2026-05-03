import { Card, WarningCard } from "./card";
import { EventsCounter } from "./EventsCounter";

function App() {
  const cohortPhotoUrl = "https://scontent.fpbh2-1.fna.fbcdn.net/v/t39.30808-6/657373242_967605205933183_7636469265135741134_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=8HvZpEkyjxMQ7kNvwF_APkW&_nc_oc=Adr84Usj5RXP-2pbmmHdf3Vjh_7_mfmXtwfZfIlelfXQFyffiwiamTc4nlZd6QgBIeL-akASLP2MR3PGc4G_IGps&_nc_zt=23&_nc_ht=scontent.fpbh2-1.fna&_nc_gid=58y2H_RMYo1S2WpV6WRubA&_nc_ss=7b2a8&oh=00_Af3SWOCgu7I-Di8-qzjFg0DMJ5NP573-_yE70CwfrEIaVg&oe=69F97331";

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-12">
      
      <h1 className="text-5xl font-black text-gray-900 mb-16 tracking-tight">
        Reusable Component Shell
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 w-full max-w-7xl mb-20">
        
        {/* Card 1: Event - Bold Large Text */}
        <Card title="Event Details">
          <div className="text-center">
            <h4 className="text-4xl font-black text-gray-900">Site Tour</h4>
            <p className="text-blue-600 font-extrabold italic mt-2 uppercase text-lg">
              Tuesday · 9 AM
            </p>
          </div>
        </Card>

        {/* Card 2: Photo - Bigger Label */}
        <Card title="Photo Gallery">
          <div className="flex flex-col items-center w-full">
            <img 
              src={cohortPhotoUrl} 
              alt="Cohort 3" 
              className="w-full h-48 object-cover rounded-lg shadow-md mb-6 transition-transform hover:scale-105" 
            />
            <p className="font-black text-3xl text-gray-800 tracking-tight">Cohort 3</p>
          </div>
        </Card>

        {/* Card 3: Inspiration - Centered and Larger */}
        <Card title="Inspiration">
          <div className="text-center w-full">
            <span className="text-blue-200 text-6xl font-serif block leading-none mb-2">“</span>
            <blockquote className="italic font-black text-2xl text-gray-800 mb-6 px-4">
              Build the future
            </blockquote>
            <div className="h-[2px] bg-gray-100 w-3/4 mx-auto mb-6"></div>
            <cite className="text-lg font-bold text-gray-400 not-italic uppercase tracking-widest">
              — H.M. the King
            </cite>
          </div>
        </Card>

        {/* Card 4: Activity Tracker */}
        <Card title="Activity Tracker">
          <EventsCounter />
        </Card>

      </div>

      {/* System Notice - Large Warning Card */}
      <div className="w-full max-w-2xl">
        <WarningCard title="System Notice">
          <p className="text-center text-lg font-bold text-amber-800 leading-relaxed px-8 py-2">
            This card uses composition to wrap the base Card and apply a custom yellow border style.
          </p>
        </WarningCard>
      </div>
    </main>
  );
}

export default App;