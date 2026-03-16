import { createClient } from '@/utils/supabase/server'
import { Trophy, Star, Shield, Users, Medal } from 'lucide-react'

export default async function LeaderboardPage() {
  const supabase = await createClient()

  // Fetch top students
  const { data: topStudents } = await supabase
    .from('profiles')
    .select('id, name, department, year, reputation_score, is_admin')
    .order('reputation_score', { ascending: false })
    .limit(50)

  // Aggregate for top departments
  const deptScores: Record<string, number> = {}
  if (topStudents) {
      topStudents.forEach(student => {
          if (student.department) {
             deptScores[student.department] = (deptScores[student.department] || 0) + (student.reputation_score || 0)
          }
      })
  }
  
  const sortedDepts = Object.entries(deptScores).sort((a, b) => b[1] - a[1])

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 overflow-y-auto relative min-h-screen z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-5xl z-10 space-y-8 mt-10 mb-20 relative">
         
         {/* Page Header */}
         <div className="border-b border-white/10 pb-6 space-y-3">
             <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-yellow-500/30 shadow-inner">
                    <Shield size={24} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                 </div>
                 <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Leaderboard</h1>
             </div>
             <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed px-1 max-w-2xl">
                 The definitive ranking of Enigma scholars. Reputation is earned through deployed projects, hackathon wins, and active contributions.
             </p>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
            
            {/* Top Students */}
            <div className="lg:col-span-2 space-y-4">
                <h2 className="text-white font-bold text-xl flex items-center gap-3 border-b border-white/10 pb-3 font-sans">
                   <Trophy size={20} className="text-purple-400" /> Elite Scholars
                </h2>

                <div className="glass-card rounded-2xl overflow-hidden relative group transition-all">
                   <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 opacity-80 z-20"></div>
                   
                   {!topStudents || topStudents.length === 0 ? (
                       <div className="p-16 text-center text-gray-400 font-sans text-sm">
                           No data available to compile rankings.
                       </div>
                   ) : (
                       <div className="divide-y divide-white/10 relative z-10 bg-black/10">
                           {topStudents.map((student, index) => (
                               <div key={student.id} className="p-4 md:p-5 flex items-center gap-4 hover:bg-white/5 transition-colors group/row">
                                  
                                  <div className="w-10 font-bold text-xl text-center shrink-0 font-sans italic">
                                      {index === 0 ? <Medal className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)] mx-auto" size={28} /> : 
                                       index === 1 ? <Medal className="text-gray-300 drop-shadow-[0_0_8px_rgba(209,213,219,0.6)] mx-auto" size={26} /> :
                                       index === 2 ? <Medal className="text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.6)] mx-auto" size={24} /> :
                                       <span className="text-gray-500 group-hover/row:text-white transition-colors">{index + 1}</span>}
                                  </div>

                                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                                      <div className="flex items-center gap-3">
                                          <span className="font-bold text-white text-lg truncate tracking-tight font-sans transition-all group-hover/row:text-blue-300">{student.name || 'Anonymous Scholar'}</span>
                                          {student.is_admin && <span className="bg-gradient-to-r from-rose-500 to-orange-500 text-white text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider shadow-sm">Admin</span>}
                                      </div>
                                      <div className="text-xs text-gray-400 font-sans font-medium flex items-center gap-2 mt-0.5">
                                          <span className="text-indigo-300">{student.department || 'Undecided'}</span>
                                          <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                                          <span>Class of {student.year || 'N/A'}</span>
                                      </div>
                                  </div>

                                  <div className="flex items-center gap-2 bg-white/5 px-4 py-2.5 rounded-xl border border-white/10 group-hover/row:border-yellow-500/30 group-hover/row:bg-yellow-500/10 transition-all shrink-0">
                                      <Star size={16} className="text-yellow-400 group-hover/row:fill-yellow-400 group-hover/row:drop-shadow-[0_0_8px_rgba(250,204,21,0.8)] transition-all" />
                                      <span className="font-sans font-bold text-white text-lg">{student.reputation_score || 0}</span>
                                  </div>

                               </div>
                           ))}
                       </div>
                   )}
                </div>
            </div>

            {/* Department Standings */}
            <div className="space-y-4">
               <h2 className="text-white font-bold text-xl flex items-center gap-3 border-b border-white/10 pb-3 font-sans">
                   <Users size={20} className="text-cyan-400" /> Department Standings
               </h2>

               <div className="glass-card rounded-2xl relative group transition-all p-6 md:p-8 space-y-8">
                   <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 opacity-80 z-20 rounded-t-2xl"></div>
                   
                   {sortedDepts.length === 0 ? (
                       <div className="text-center text-gray-400 font-sans text-sm">
                           No department data available.
                       </div>
                   ) : (
                       sortedDepts.map(([dept, score], index) => {
                           const maxScore = sortedDepts[0][1] || 1;
                           const widthPct = Math.max(12, (score / maxScore) * 100);
                           
                           // Rotate gradient colors based on index
                           const gradients = [
                               "from-indigo-500 to-purple-500",
                               "from-cyan-500 to-blue-500",
                               "from-emerald-400 to-teal-500",
                               "from-orange-400 to-rose-500"
                           ];
                           const barGradient = gradients[index % gradients.length];

                           return (
                               <div key={dept} className="space-y-3 block">
                                   <div className="flex justify-between items-end font-sans">
                                       <span className="text-white font-semibold text-sm truncate pr-2">{dept || 'Unknown'}</span>
                                       <span className="text-sm font-bold text-gray-300">{score} pts</span>
                                   </div>
                                   <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden relative shadow-inner">
                                       <div 
                                          className={`bg-gradient-to-r ${barGradient} h-full rounded-full transition-all duration-1000 ease-out shadow-sm`} 
                                          style={{ width: `${widthPct}%` }}
                                       />
                                   </div>
                               </div>
                           )
                       })
                   )}
               </div>
            </div>

         </div>

      </div>
    </div>
  )
}
