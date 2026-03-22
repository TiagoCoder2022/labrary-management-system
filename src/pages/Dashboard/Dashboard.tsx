import StateCard from "./StateCard"
import { statsConfig } from "./StateConfig"
import { AutoAwesome } from "@mui/icons-material"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CurrentLoans from "./CurrentLoans"
import Reservation from "./Reservation"
import ReadingHistory from "./ReadingHistory"
import Recommandation from "./Recommandation"

function Dashboard() {  
  const stateData = statsConfig({
    myLoans: [1,2,3,],
    reservations: [1,2],
    stats: {
      readingStreak: 5
    }
  })
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to bg-purple-500 py-8">
      <div className="max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-bold text-indigo-500">My {" "}
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Dashboard</span>
          </h1>

          <p className="text-lg text-gray-600 mt-4">Manage your resources and view your reading progress.</p>
        </div>

        {/* State Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          { stateData.map((item) => <StateCard 
            key={item.id} 
            bgColor={item.bgColor}
            textColor={item.textColor}
            icon={item.icon}
            value={item.value}
            title={item.title}
            subtitle={item.subtitle}
            />) }
        </div>

        {/* Reading Progress */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">2026 Reading Goal</h3>
                <p className="text-gray-600"> {254} of 30 books read</p>
              </div>

              <div className="p-3 bg-linear-to-br from-indigo-100 to-purple-100 rounded-full ">
                <AutoAwesome sx={{fontSize: 32, color: "#4F46E5"}} />
                {/* <SparklesIcon fill="#4F46E5" className="text-indigo-500" size={32} /> */}
              </div>
            </div>

            {/* <LinearProgress variant="determinate" value={30}/> */}
            <Progress  value={35} className="h-3 bg-indigo-200 "/>
            <p className="text-sm text-gray-600 mt-2">70%</p>
        </div>

        {/* Tab section */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden p-6">
            <Tabs defaultValue="loans" className="w-100] flex justify-center">
              <TabsList variant="line" className="">
                <TabsTrigger value="loans">Current Loans</TabsTrigger>
                <TabsTrigger value="reservations">Reservations</TabsTrigger>
                <TabsTrigger value="history">Reading History</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              <TabsContent value="loans"><CurrentLoans /></TabsContent>
              <TabsContent value="reservations"><Reservation /></TabsContent>
              <TabsContent value="history"><ReadingHistory /></TabsContent>
              <TabsContent value="recommendations"><Recommandation /></TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
