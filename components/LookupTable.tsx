
import React, { useState, useMemo } from 'react';
import { TASK_DATA, DEPARTMENT_INTRO } from '../constants';
import { Search, Phone, Mail, User, Briefcase, Users, Layout, Monitor, Volume2, CheckCircle2, FileCheck, ArrowRight, ShieldCheck } from 'lucide-react';
import { TaskGroup } from '../types';

export const LookupTable: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => {
    return TASK_DATA.filter(group => {
      const lowerSearch = searchTerm.toLowerCase();
      return (
        group.team.toLowerCase().includes(lowerSearch) ||
        group.category.toLowerCase().includes(lowerSearch) ||
        group.tasks.some(task => task.toLowerCase().includes(lowerSearch)) ||
        group.contacts.some(c => c.name.toLowerCase().includes(lowerSearch) || c.unit?.toLowerCase().includes(lowerSearch))
      );
    });
  }, [searchTerm]);

  // Group by Team
  const groupedData = useMemo(() => {
    const groups: { [key: string]: TaskGroup[] } = {};
    filteredData.forEach(item => {
      // Create a key based on team + exact contacts to group identical contact cards
      if (!groups[item.team]) {
        groups[item.team] = [];
      }
      groups[item.team].push(item);
    });
    
    const teamOrder = [
      "Team Tuyển dụng - Đào tạo",
      "Team Nhân sự",
      "Bộ phận Hành chính",
      "Truyền thông nội bộ",
      "Quản trị hệ thống"
    ];
    
    return teamOrder.map(teamName => ({
      team: teamName,
      items: groups[teamName] || []
    })).filter(g => g.items.length > 0);
  }, [filteredData]);

  const getTeamStyles = (teamName: string) => {
    switch (teamName) {
      case "Team Tuyển dụng - Đào tạo":
        return {
          id: "recruitment",
          headerGradient: "from-teal-500 to-teal-600",
          bgLight: "bg-teal-50",
          bgMedium: "bg-teal-100",
          borderLight: "border-teal-100",
          containerBg: "bg-teal-50/30",
          borderColor: "border-teal-200",
          textDark: "text-teal-800",
          textMedium: "text-teal-600",
          icon: Users
        };
      case "Team Nhân sự":
        return {
          id: "hr",
          headerGradient: "from-emerald-500 to-green-600",
          bgLight: "bg-emerald-50",
          bgMedium: "bg-emerald-100",
          borderLight: "border-emerald-100",
          containerBg: "bg-emerald-50/30",
          borderColor: "border-emerald-200",
          textDark: "text-emerald-800",
          textMedium: "text-emerald-600",
          icon: Users
        };
      case "Bộ phận Hành chính":
        return {
          id: "admin",
          headerGradient: "from-orange-500 to-amber-600",
          bgLight: "bg-orange-50",
          bgMedium: "bg-orange-100",
          borderLight: "border-orange-100",
          containerBg: "bg-orange-50/30",
          borderColor: "border-orange-200",
          textDark: "text-orange-800",
          textMedium: "text-orange-600",
          icon: Layout
        };
      case "Truyền thông nội bộ":
        return {
          id: "comms",
          headerGradient: "from-pink-500 to-rose-600",
          bgLight: "bg-pink-50",
          bgMedium: "bg-pink-100",
          borderLight: "border-pink-100",
          containerBg: "bg-pink-50/30",
          borderColor: "border-pink-200",
          textDark: "text-pink-800",
          textMedium: "text-pink-600",
          icon: Volume2
        };
      case "Quản trị hệ thống":
        return {
          id: "it",
          headerGradient: "from-slate-600 to-slate-700",
          bgLight: "bg-slate-50",
          bgMedium: "bg-slate-200",
          borderLight: "border-slate-200",
          containerBg: "bg-slate-50/50",
          borderColor: "border-slate-300",
          textDark: "text-slate-800",
          textMedium: "text-slate-600",
          icon: Monitor
        };
      default:
        return {
          id: "other",
          headerGradient: "from-blue-500 to-blue-600",
          bgLight: "bg-blue-50",
          bgMedium: "bg-blue-100",
          borderLight: "border-blue-100",
          containerBg: "bg-blue-50/30",
          borderColor: "border-blue-200",
          textDark: "text-blue-800",
          textMedium: "text-blue-600",
          icon: Briefcase
        };
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Logic to separate "bottom groups" if needed, but for the redesign we might want consistent block layout
  const bottomGroups = ["Truyền thông nội bộ", "Quản trị hệ thống"];
  const mainGroups = groupedData.filter(g => !bottomGroups.includes(g.team));
  const sideGroups = groupedData.filter(g => bottomGroups.includes(g.team));

  const renderTeamSection = (group: { team: string; items: TaskGroup[] }, fullWidth = true) => {
    const styles = getTeamStyles(group.team);
    const TeamIcon = styles.icon;
    
    // Logic to merge cards that share identical contacts
    const mergedCards: { contacts: any[], items: TaskGroup[] }[] = [];
    
    group.items.forEach(item => {
        const contactSignature = JSON.stringify(item.contacts);
        const existingGroup = mergedCards.find(g => JSON.stringify(g.contacts) === contactSignature);
        
        if (existingGroup) {
            existingGroup.items.push(item);
        } else {
            mergedCards.push({
                contacts: item.contacts,
                items: [item]
            });
        }
    });

    return (
      <div 
        key={group.team} 
        id={styles.id} 
        className={`rounded-3xl p-6 md:p-8 ${styles.containerBg} border border-transparent ${fullWidth ? 'col-span-2' : ''} scroll-mt-24`}
      >
         {/* Team Header */}
         <div className="flex items-center gap-4 mb-8">
            <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${styles.headerGradient} text-white shadow-lg shadow-gray-200 ring-4 ring-white`}>
                <TeamIcon size={28} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 tracking-tight">{group.team}</h3>
              <div className={`h-1 w-12 mt-2 rounded-full bg-gradient-to-r ${styles.headerGradient} opacity-50`}></div>
            </div>
         </div>

         {/* Cards Grid */}
         <div className={`grid gap-6 ${fullWidth ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {mergedCards.map((mergedGroup, index) => (
              <div key={index} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden relative col-span-full">
                {/* Decoration */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${styles.headerGradient} opacity-100`}></div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Render Categories as Distinct Grid Cells */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {mergedGroup.items.map((item, idx) => (
                          <div 
                            key={item.id} 
                            className={`rounded-xl p-4 border ${styles.borderLight} ${styles.bgLight} bg-opacity-30 hover:bg-opacity-70 transition-colors h-full`}
                          >
                             <h4 className={`font-bold text-base mb-2.5 ${styles.textDark} flex items-center gap-2 border-b ${styles.borderColor} border-dashed pb-2`}>
                                <div className={`w-2 h-2 rounded-full ${styles.headerGradient.replace('from-', 'bg-').split(' ')[0]}`}></div>
                                {item.category}
                             </h4>
                             <ul className="space-y-2">
                                {item.tasks.map((task, tIdx) => (
                                    <li key={tIdx} className="flex items-start gap-2.5">
                                    <CheckCircle2 size={14} className={`mt-0.5 flex-shrink-0 ${styles.textMedium} opacity-80`} />
                                    <span className="leading-snug text-[13px] text-gray-600 font-medium">{task}</span>
                                    </li>
                                ))}
                            </ul>
                          </div>
                      ))}
                  </div>

                  {/* Shared Contacts Footer */}
                  <div className="pt-4 mt-auto border-t border-gray-100">
                    <div className="text-[10px] uppercase font-bold text-gray-400 mb-3 tracking-wider">Đầu mối liên hệ chung:</div>
                    <div className="space-y-3">
                      {mergedGroup.contacts.map((contact, idx) => (
                        <div key={idx} className={`flex items-start justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group/contact`}>
                          <div className="flex items-start gap-3 overflow-hidden">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-sm text-gray-400 flex-shrink-0 border border-gray-100`}>
                              <User size={14} />
                            </div>
                            <div className="min-w-0 flex flex-col justify-center">
                              <div className="font-bold text-gray-800 text-sm leading-tight">{contact.name}</div>
                              
                              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                                {/* Display Phone */}
                                {contact.phone && (
                                  <div className="flex items-center gap-1 text-[11px] text-gray-600 font-semibold hover:text-blue-600 transition-colors cursor-pointer bg-white px-1.5 rounded-md border border-gray-100">
                                      <Phone size={10} className="opacity-70" />
                                      <span>{contact.phone}</span>
                                  </div>
                                )}

                                {/* Display Email */}
                                {contact.email && (
                                  <div className="flex items-center gap-1 text-[11px] text-gray-500 truncate" title={contact.email}>
                                    <Mail size={10} className="opacity-70 flex-shrink-0" />
                                    <span className="truncate hover:text-blue-600 transition-colors cursor-pointer">{contact.email}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-end gap-1.5 pl-2 flex-shrink-0">
                             {contact.unit && (
                                <span className={`text-[10px] px-2 py-0.5 rounded-md font-extrabold whitespace-nowrap shadow-sm border border-white/50 ${
                                  contact.unit === 'VPG' ? 'bg-indigo-100 text-indigo-700' :
                                  contact.unit === 'SPT' ? 'bg-purple-100 text-purple-700' :
                                  'bg-gray-200 text-gray-600'
                                }`}>
                                  {contact.unit}
                                </span>
                              )}
                              {contact.ext && (
                                <span className="bg-white px-2 py-0.5 rounded border border-gray-200 shadow-sm text-[10px] font-bold text-gray-700 whitespace-nowrap">
                                  Ext: {contact.ext}
                                </span>
                              )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
         </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* Search Hero */}
      <div className="relative max-w-3xl mx-auto -mt-4 mb-4 z-10">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <div className="relative bg-white rounded-2xl shadow-xl flex items-center p-2">
            <Search className="ml-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={24} />
            <input
              type="text"
              placeholder="Tìm kiếm công việc, tên nhân viên, hoặc phòng ban..."
              className="w-full px-4 py-4 text-lg bg-transparent border-none outline-none text-gray-700 placeholder-gray-400 focus:ring-0"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
               <button 
                  onClick={() => setSearchTerm('')}
                  className="mr-4 px-3 py-1 text-xs font-semibold text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
               >
                  Xóa
               </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Nav (Only show if no search) */}
      {!searchTerm && (
        <div className="flex flex-wrap gap-3 justify-center sticky top-24 z-30 py-4 bg-gradient-to-b from-white/90 via-white/80 to-transparent backdrop-blur-sm -mx-4 px-4 border-b border-gray-100/50">
           {groupedData.map(group => {
              const styles = getTeamStyles(group.team);
              return (
                 <button 
                    key={group.team}
                    onClick={() => scrollToSection(styles.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 shadow-sm border border-gray-100 bg-white hover:-translate-y-0.5 hover:shadow-md flex items-center gap-2 ${styles.textDark} hover:bg-gray-50`}
                 >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${styles.headerGradient}`}></div>
                    {group.team}
                 </button>
              )
           })}
        </div>
      )}

      {/* Approval Flow Section */}
      <div className="bg-white rounded-3xl shadow-soft border border-orange-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 flex items-center gap-3 text-white">
           <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <ShieldCheck size={20} />
           </div>
           <h3 className="font-bold text-lg">Luồng phê duyệt chứng từ pháp lý (Tạm thời)</h3>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Flow 1: Administrative */}
           <div className="relative group">
              <div className="absolute inset-0 bg-orange-50 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-transform"></div>
              <div className="relative bg-white border border-orange-100 rounded-2xl p-6 shadow-sm">
                 <h4 className="font-bold text-orange-800 mb-4 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
                    Công tác Hành chính
                 </h4>
                 <p className="text-xs text-gray-500 mb-6 pl-4 border-l-2 border-orange-200 font-medium">Thanh toán chi phí liên quan VPG...</p>
                 
                 <div className="flex items-center justify-between relative px-2">
                    {/* Step 1 */}
                    <div className="text-center z-10 flex flex-col items-center group/step">
                       <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-2 font-bold text-base border-2 border-orange-100 shadow-sm group-hover/step:bg-orange-100 transition-colors">
                          L
                       </div>
                       <div className="text-xs font-bold text-gray-800">Ms. Linh</div>
                       <div className="text-[10px] text-orange-700 uppercase font-extrabold bg-orange-100 px-2.5 py-1 rounded-full mt-1 inline-block">Thẩm định / Phê duyệt</div>
                    </div>

                    {/* Arrow */}
                    <div className="flex-1 h-0.5 bg-orange-100 mx-4 relative self-center -mt-6">
                        <ArrowRight className="absolute right-0 -top-2.5 text-orange-300" size={20} />
                    </div>

                    {/* Step 2 */}
                    <div className="text-center z-10 flex flex-col items-center group/step">
                       <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl flex items-center justify-center mb-2 font-bold text-base border-2 border-white shadow-md shadow-orange-200 transform group-hover/step:scale-105 transition-transform">
                          H
                       </div>
                       <div className="text-xs font-bold text-gray-800">Ms. Hạnh</div>
                       <div className="text-[10px] text-white uppercase font-extrabold bg-orange-500 px-2.5 py-1 rounded-full mt-1 inline-block shadow-sm">Ký đại diện</div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Flow 2: HR */}
           <div className="relative group">
              <div className="absolute inset-0 bg-blue-50 rounded-2xl transform -rotate-1 group-hover:rotate-0 transition-transform"></div>
               <div className="relative bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
                 <h4 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                    Công tác Nhân sự
                 </h4>
                 <p className="text-xs text-gray-500 mb-6 pl-4 border-l-2 border-blue-200 font-medium">Ký HĐLĐ, ban hành chính sách SPT...</p>
                 
                 <div className="flex items-center justify-between relative px-2">
                    {/* Step 1 */}
                    <div className="text-center z-10 flex flex-col items-center group/step">
                       <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-2 font-bold text-base border-2 border-blue-100 shadow-sm group-hover/step:bg-blue-100 transition-colors">
                          H
                       </div>
                       <div className="text-xs font-bold text-gray-800">Ms. Hạnh</div>
                       <div className="text-[10px] text-blue-700 uppercase font-extrabold bg-blue-100 px-2.5 py-1 rounded-full mt-1 inline-block">Thẩm định / Phê duyệt</div>
                    </div>

                    {/* Arrow */}
                    <div className="flex-1 h-0.5 bg-blue-100 mx-4 relative self-center -mt-6">
                        <ArrowRight className="absolute right-0 -top-2.5 text-blue-300" size={20} />
                    </div>

                    {/* Step 2 */}
                    <div className="text-center z-10 flex flex-col items-center group/step">
                       <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl flex items-center justify-center mb-2 font-bold text-base border-2 border-white shadow-md shadow-blue-200 transform group-hover/step:scale-105 transition-transform">
                          L
                       </div>
                       <div className="text-xs font-bold text-gray-800">Ms. Linh</div>
                       <div className="text-[10px] text-white uppercase font-extrabold bg-blue-500 px-2.5 py-1 rounded-full mt-1 inline-block shadow-sm">Ký đại diện</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Dept Intro */}
      <div className="bg-white rounded-3xl shadow-soft p-8 border border-gray-100 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-50 to-transparent rounded-bl-full opacity-50"></div>
         <div className="relative z-10">
             <div className="flex items-center gap-3 mb-4">
                 <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl text-white shadow-md shadow-indigo-200">
                     <FileCheck size={20} />
                 </div>
                 <h3 className="text-xl font-bold text-gray-800">Giới thiệu chung</h3>
             </div>
             <p className="text-gray-600 leading-relaxed text-base font-medium mb-8">
               {DEPARTMENT_INTRO.overview}
             </p>

            {/* Leadership Roles - Rendered below overview if available */}
            {DEPARTMENT_INTRO.leaders && DEPARTMENT_INTRO.leaders.length > 0 && (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                  {DEPARTMENT_INTRO.leaders.map((leader, index) => (
                    <div key={index} className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="bg-white w-full rounded-xl p-3 mb-4 text-center border border-gray-100 shadow-sm">
                           <h4 className="font-bold text-lg text-gray-800">{leader.title}</h4>
                        </div>
                        
                        <ul className="space-y-2 mb-6">
                           {leader.responsibilities?.map((res, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                                 <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0"></span>
                                 <span>{res}</span>
                              </li>
                           ))}
                        </ul>

                        <div className="mt-auto border-t border-gray-200 pt-4 text-center">
                           <div className="font-bold text-gray-800 text-base">{leader.name}</div>
                           <div className="flex items-center justify-center gap-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                 <Mail size={12} /> {leader.email}
                              </span>
                              <span className="flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-gray-200">
                                 Ext: <span className="font-bold text-gray-700">{leader.ext}</span>
                              </span>
                           </div>
                        </div>
                    </div>
                  ))}
               </div>
            )}
         </div>
      </div>

      {/* Team Sections - Stacked with distinct styles */}
      <div className="space-y-12">
        {mainGroups.map(group => renderTeamSection(group))}
        
        {/* Bottom Groups - Side by Side on large screens */}
        {sideGroups.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {sideGroups.map(group => renderTeamSection(group, false))}
          </div>
        )}
      </div>
    </div>
  );
};
